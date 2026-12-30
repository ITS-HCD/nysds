# Welcome!

We're glad you’re thinking about contributing to New York State's Design System (NYSDS). Here are a few things you should know before you get started.

NYSDS is for everyone. It an open source project that accepts contributions from our community members. Your contributions help make the Design System better for everyone that uses it.

## Code of Conduct

New York State's Design System team is committed to building a safe, welcoming, harassment-free culture for everyone. Our team is a part of the Human-Centered Design Team within the Office of Information Technology Services (ITS).

We encourage you to read this project's Contribution Guide (you are here), its [LICENSE](https://github.com/ITS-HCD/nysds/blob/main/LICENSE.md) and its [README](https://github.com/ITS-HCD/nysds/blob/main/README.md). If you have questions, send us an [email](mailto:designsystem@its.ny.gov).

## How you can contribute

### Getting Started

Anyone can contribute to NYSDS. Whether it's submitting a bug or proposing a new component, we welcome your ideas on how to improve the Design System.

First time contributor? We’re here to help guide you through a successful contribution. We review all contributions before merging them into the Design System. If you’re unsure about anything, [just email us](mailto:designsystem@its.ny.gov) — or submit your issue or pull request anyway to get the conversation started.

Before submitting a contribution, you’ll just need to create a GitHub account or sign in to your existing account.

### Submitting bugs and issues

- Check [the backlog](https://github.com/ITS-HCD/nysds/issues) to see if your bug has already been reported
- Document how to reproduce the bug
- Submit an issue using the [issues page](https://github.com/ITS-HCD/nysds/issues)

### Proposing feature requests or enhancements

- Check the [backlog of current feature requests](https://github.com/ITS-HCD/nysds/discussions)
- Submit an issue

### Submitting pull requests

- Fork the repository
- Create a branch
- Make your changes
- Submit a pull request
- Link your pull request to the issue you created

### Updating accessibility tests

Each component's accessibility tests live in its package, in `packages/nys-{name}/src/nys-{name}.a11y.json`. When you change how a component behaves, update its tests in the same pull request, and run `npm run a11y:check`.

- [Accessibility test data](src/a11y/ACCESSIBILITY-TESTS.md): the file format and rules
- [Accessibility testing for each release](src/a11y/ACCESSIBILITY-RELEASE-SCOPING.md): how a release's tests are chosen and recorded
## Local Development

This repository is an npm workspaces monorepo orchestrated with [Turborepo](https://turbo.build/):

- `packages/*`: individual web components (`packages/nys-*`), design tokens (`packages/tokens`), styles (`packages/styles`), framework wrappers (`packages/react`, `packages/angular`, `packages/vue`), `packages/codegen`, and `packages/mcp-server`.
- `framework-examples/*`: sample apps used to verify framework integrations.

### Setup

```sh
npm install
```

### Common Commands

- **Storybook (port 6006):** `npm run storybook` (or `npm run storybook:build:all` to build all packages first)
- **Tests (root-level):** `npm run test` (runs Web Test Runner across the repo; note that `npm run test` wraps `wtr --node-resolve || true`, and running `wtr` per package can exit non-zero if `pretest` Playwright browsers aren't installed or if a package has no matching test files)
- **Build all packages & wrappers:** `npm run build:all` (or `npm run build:packages` for component packages only)
- **Generators:**
  - Scaffold a new component: `npm run gen:new-comp`
  - Regenerate Storybook stories / Custom Elements Manifest: `npm run gen:stories`
- **Lint:** `npm run lint` (or `npm run lint:fix`)

## How we prioritize

Once you've submitted a contribution, we'll triage it based on the following considerations:

1. **Size:** Can we accomplish this in a sprint or will this take longer?
2. **Severity:** What type of functionality is impacted? Is there a workaround?
3. **Priority:** Does this align with our vision and roadmap goals?

Note: We prioritize issues that affect accessibility.

These considerations help us decide if and when we can work on the issue. If the issue is accepted, we will schedule them for an upcoming sprint (a 2-week work period).

You can stay up to date on the status of your contributions through [GitHub email notifications](https://docs.github.com/en/account-and-profile/managing-subscriptions-and-notifications-on-github/setting-up-notifications/configuring-notifications) (external link) and the assigned labels on the issue.

## Naming Conventions

When submitting a contribution, please follow the naming conventions used in the project. This helps us maintain consistency, makes your contributions easier to understand, and helps others sort and find existing issues to avoid creating duplicates.

### Issues

All issues should have a prefix that indicates the type of issue. Prefixes should be in all-caps at all times. The following prefixes are used:

- **BUG:** For bugs or errors in the system.
- **COMPONENT:** For new components.
- **ENHANCEMENT:** For enhancements to an existing component.
- **PATTERN:** For a new design pattern.
- **DOCS:** For changes/updates to the documentation.
- **SPIKE:** For research or investigation into a new feature or component.
- **DESIGN:** For design of new components, enhancements, or patterns.

### Branches

- **fix/**: For bug fixes.
- **component/**: For new components.
- **enhancement/**: For enhancements to existing components.
- **pattern/**: For new design patterns.
- **docs/**: For changes/updates to the documentation.

## Licenses and attribution

> For complete attribution and licensing information for parts of the project that are and are not in the public domain, see the [LICENSE](https://github.com/ITS-HCD/nysds/blob/main/LICENSE.md).
