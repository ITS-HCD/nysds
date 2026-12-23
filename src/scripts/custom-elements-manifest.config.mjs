import { customElementVsCodePlugin } from "custom-element-vs-code-integration";
import { cemExamplesPlugin } from "@nysds/cem-plugin-examples";
import {
  formControlPlugin,
  reactPlugin,
  angularPlugin,
  vuePlugin,
  depsPlugin,
} from "@nysds/codegen/cem-plugins";

// Plugin to extract custom JSDoc tags (@accessibility, @usage, etc.) from source files
import fs from "fs";
import path from "path";

/**
 * Extracts `@render <Title>` JSDoc tags and attaches them as `render` onto the
 * matching `@example <Title>` entry produced by cem-plugin-examples.
 *
 * Parsing mirrors cem-plugin-examples: it reads the tag comment off the
 * TypeScript JSDoc AST (which already strips the leading `*` prefixes), takes
 * the first line as the title, and unwraps a fenced code block if present.
 */
const CAPTION_RE = /^<caption>(?<caption>.*)<\/caption>\s*(?<rest>.*)/ms;
const NEWLINE_RE = /^(?<caption>[^\n]+)\n(?<rest>.*)/ms;
const CODEBLOCK_RE = /^```(?<lang>\w*)\s*\n(?<code>[\s\S]*?)```\s*$/m;

function parseRenderTag(comment) {
  const RE = comment.startsWith("<caption>") ? CAPTION_RE : NEWLINE_RE;
  const match = comment.match(RE);
  if (!match?.groups) return null;

  const title = match.groups.caption.trim();
  const body = match.groups.rest.trim();

  const codeMatch = body.match(CODEBLOCK_RE);
  if (codeMatch?.groups) {
    return { title, code: codeMatch.groups.code.trim() };
  }
  return { title, code: body };
}

const renderTagsPlugin = () => {
  /** Map<modulePath, Map<declarationName, Array<{title, code}>>> */
  const collected = new Map();

  return {
    name: "nysds-render-tags",
    analyzePhase({ ts, node, moduleDoc }) {
      if (!ts.isClassDeclaration(node) || !("jsDoc" in node)) return;
      const className = node.name?.getText();
      if (!className) return;

      for (const jsdoc of node.jsDoc ?? []) {
        if (!Array.isArray(jsdoc.tags)) continue;
        for (const tag of jsdoc.tags) {
          let tagName;
          try {
            tagName = tag.tagName.getText();
          } catch {
            continue;
          }
          if (tagName !== "render") continue;
          if (typeof tag.comment !== "string") continue;

          const parsed = parseRenderTag(tag.comment);
          if (!parsed) continue;

          if (!collected.has(moduleDoc.path)) {
            collected.set(moduleDoc.path, new Map());
          }
          const byClass = collected.get(moduleDoc.path);
          if (!byClass.has(className)) byClass.set(className, []);
          byClass.get(className).push(parsed);
        }
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      for (const mod of customElementsManifest.modules) {
        const byClass = collected.get(mod.path);
        if (!byClass || !mod.declarations) continue;

        for (const decl of mod.declarations) {
          const renderBlocks = byClass.get(decl.name);
          if (!renderBlocks) continue;

          for (const { title, code } of renderBlocks) {
            const example = decl.examples?.find((ex) => ex.title === title);
            if (example) {
              example.render = code;
            } else {
              console.warn(
                `[nysds-render-tags] ${mod.path}: @render "${title}" has no matching @example — skipped.`,
              );
            }
          }
        }
      }
    },
  };
};

const customJsDocTagsPlugin = () => ({
  name: "nysds-jsdoc-tags",
  packageLinkPhase({ customElementsManifest }) {
    for (const mod of customElementsManifest.modules) {
      if (!mod.declarations) continue;

      const sourceFile = mod.path;
      if (!fs.existsSync(sourceFile)) continue;

      const content = fs.readFileSync(sourceFile, "utf-8");

      for (const decl of mod.declarations) {
        if (decl.kind !== "class") continue;

        const classNameRegex = new RegExp(
          `(\\/\\*\\*[\\s\\S]*?\\*\\/)?\\s*export\\s+class\\s+${decl.name}`,
          "m",
        );
        const match = content.match(classNameRegex);
        if (!match || !match[1]) continue;

        const docComment = match[1];

        const extractBullets = (raw) =>
          raw
            .split(/\n\s*\*\s*-\s*/)
            .map((s) =>
              s
                .replace(/^\*?\s*-?\s*/, "")
                .replace(/\n\s*\*\s*/g, " ")
                .trim(),
            )
            .filter(Boolean);

        // Bullet-list JSDoc tags that read to the next @tag (or end of comment)
        // and get attached to the declaration under the matching property name.
        const bulletTags = [
          { tag: "usagedos", prop: "usagedos" },
          { tag: "usagedonts", prop: "usagedonts" },
          { tag: "usage", prop: "usage" },
        ];

        for (const { tag, prop } of bulletTags) {
          const tagMatch = docComment.match(
            new RegExp(
              `@${tag}\\s+([\\s\\S]*?)(?=\\n\\s*\\*?\\s*@|\\n\\s*\\*\\/)`,
            ),
          );
          if (tagMatch) {
            decl[prop] = extractBullets(tagMatch[1]);
          }
        }
      }
    }
  },
});

/**
 * Makes member/attribute `type` and `default` readable without the source:
 *
 * 1. Type aliases declared in the same module (e.g. `type HeadingLevel = "h1" | ...`)
 *    are replaced by their definition, so `HeadingLevel` reads `"h1" | ... | "h6"`.
 * 2. When a default is not a literal (e.g. `= DEFAULT_LANDMARK_LABEL`), the
 *    member's JSDoc `@default` is used instead. Literal defaults are left alone.
 *
 * Runs before the framework wrapper plugins so they see the resolved types.
 */
const typeAndDefaultResolverPlugin = () => {
  /** Map<modulePath, Map<aliasName, typeText>> */
  const aliases = new Map();
  /** Map<modulePath, Map<"Class.member", defaultText>> */
  const jsdocDefaults = new Map();

  const LITERAL_RE =
    /^(?:"[\s\S]*"|'[\s\S]*'|`[\s\S]*`|-?\d[\d_.e]*|true|false|null|undefined|\[[\s\S]*\]|\{[\s\S]*\})$/;

  const tagText = (tag) =>
    (typeof tag.comment === "string"
      ? tag.comment
      : (tag.comment ?? []).map((c) => c.text).join("")
    ).trim();

  const resolveType = (text, moduleAliases) => {
    let out = text;
    for (const [name, def] of moduleAliases) {
      out = out
        .replace(new RegExp(`\\b${name}\\b(?=\\[\\])`, "g"), `(${def})`)
        .replace(new RegExp(`\\b${name}\\b`, "g"), def);
    }
    return out;
  };

  return {
    name: "nysds-type-and-default-resolver",
    analyzePhase({ ts, node, moduleDoc }) {
      if (ts.isTypeAliasDeclaration(node) && ts.isSourceFile(node.parent)) {
        if (!aliases.has(moduleDoc.path)) aliases.set(moduleDoc.path, new Map());
        aliases
          .get(moduleDoc.path)
          .set(node.name.getText(), node.type.getText().replace(/\s+/g, " ").replace(/^\| /, ""));
      }

      if (
        (ts.isPropertyDeclaration(node) || ts.isGetAccessorDeclaration(node)) &&
        ts.isClassDeclaration(node.parent) &&
        node.parent.name
      ) {
        for (const doc of node.jsDoc ?? []) {
          for (const tag of doc.tags ?? []) {
            if (tag.tagName.getText() !== "default") continue;
            if (!jsdocDefaults.has(moduleDoc.path)) jsdocDefaults.set(moduleDoc.path, new Map());
            jsdocDefaults
              .get(moduleDoc.path)
              .set(`${node.parent.name.getText()}.${node.name.getText()}`, tagText(tag));
          }
        }
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      for (const mod of customElementsManifest.modules) {
        const moduleAliases = aliases.get(mod.path);
        const moduleDefaults = jsdocDefaults.get(mod.path);
        for (const decl of mod.declarations ?? []) {
          const entries = [
            ...(decl.members ?? []).map((m) => [m, m.name]),
            ...(decl.attributes ?? []).map((a) => [a, a.fieldName ?? a.name]),
          ];
          for (const [entry, fieldName] of entries) {
            if (moduleAliases && entry.type?.text) {
              entry.type.text = resolveType(entry.type.text, moduleAliases);
            }
            const jsdocDefault = moduleDefaults?.get(`${decl.name}.${fieldName}`);
            if (
              jsdocDefault &&
              entry.default !== undefined &&
              !LITERAL_RE.test(String(entry.default).trim())
            ) {
              entry.default = jsdocDefault;
            }
          }
        }
      }
    },
  };
};

const vscodeOpts = {
  /** Output directory to write the VSCode autocompletes to- default is the root of the project */
  outdir: "./dist/.vscode",
};

export default {
  /** Globs to analyze */
  globs: ["**/packages/**/*.ts"],
  /** Globs to exclude */
  exclude: [
    "**/packages/**/*figma.ts",
    "**/packages/**/*figma.batch.ts",
    "**/packages/**/*stories.ts",
    "**/packages/**/*logo.ts",
    "**/packages/**/*library.ts",
    "**/packages/styles/**",
    "**/packages/internals/**",
    "**/packages/nys-unavbundle/**", // Re-bundles other packages' elements; declares none of its own
    "**/packages/mcp-server/**",
    // Keep dependencies, generated framework output, and example apps out of
    // the manifest. A prior branch shipped a manifest polluted with
    // packages/angular/node_modules paths; these guards prevent a repeat.
    // packages/vue/** covers the generated src/generated/*.ts wrappers.
    // packages/react/** also covers the generated nysds-jsx.d.ts, which used
    // to cause circular references when analyzed.
    "**/node_modules/**",
    "**/packages/react/**",
    "**/packages/angular/**",
    "**/packages/vue/**",
    "**/packages/codegen/**",
    "**/framework-examples/**",
  ],
  /** Directory to output CEM to */
  outdir: "./",
  /** Output CEM path to `package.json`, defaults to true */
  packagejson: true,
  /** Enable special handling for litelement */
  litelement: true,
  /** Provide custom plugins */
  plugins: [
    customJsDocTagsPlugin(),
    {
      name: "nysds-sorter",
      packageLinkPhase({ customElementsManifest }) {
        // Sort top-level modules
        customElementsManifest.modules.sort((a, b) =>
          a.path.localeCompare(b.path),
        );

        for (const mod of customElementsManifest.modules) {
          if (mod.declarations) {
            mod.declarations.sort((a, b) =>
              (a.name || "").localeCompare(b.name || ""),
            );
          }

          if (mod.exports) {
            mod.exports.sort((a, b) =>
              (a.name || "").localeCompare(b.name || ""),
            );
          }
        }
      },
    },
    cemExamplesPlugin(),
    renderTagsPlugin(),
    typeAndDefaultResolverPlugin(),
    // @nysds/codegen plugins (framework-support WS2). formControlPlugin must
    // run before the wrapper plugins so they see declaration.formControl.
    // strict: true — every form component carries an @formControl tag
    // (WS1); a missing or malformed tag fails the analyze run.
    formControlPlugin({ strict: true }),
    reactPlugin(),
    angularPlugin(),
    vuePlugin(),
    depsPlugin(),
    customElementVsCodePlugin(vscodeOpts),
  ],
  /**
   * Resolution options when using `dependencies: true`
   * For detailed information about each option, please refer to the [oxc-resolver documentation](https://github.com/oxc-project/oxc-resolver?tab=readme-ov-file#options).
   */
  resolutionOptions: {
    extensions: [".js", ".ts"],
    mainFields: ["module", "main"],
    conditionNames: ["import", "require"],
    // ... other oxc-resolver options
  },
};
