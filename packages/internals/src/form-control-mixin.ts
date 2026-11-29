import { LitElement } from "lit";
import { property } from "lit/decorators.js";
import {
  ReflectsAriaMixin,
  type Constructor,
  type ReflectsAriaInterface,
} from "./reflects-aria-mixin";
import type { FormValue } from "./types";

/** Surface added by {@link FormControlMixin}, on top of {@link ReflectsAriaInterface}. */
export declare class FormControlInterface extends ReflectsAriaInterface {
  /** Form-associated custom element opt-in. */
  static formAssociated: boolean;

  /** Push the current value into the owning form. */
  protected setFormValue(value: FormValue): void;

  /** Map a set of validity flags to `setValidity` + host `aria-invalid`. */
  protected setValidityFromState(
    flags: ValidityStateFlags,
    message?: string,
    anchor?: HTMLElement,
  ): void;

  /** Clear validity and reset `aria-invalid`. */
  protected clearValidity(): void;

  /**
   * Consumer-supplied error message. Concrete form controls declare this as a
   * public reactive `@property`; the mixin declares only the type so
   * {@link resolvedErrorMessage} can read it. The mixin never writes it.
   */
  errorMessage?: string;

  /**
   * Component-owned validation text. Store validation output here instead of
   * overwriting `errorMessage`. Assigning a new value schedules a re-render.
   */
  protected internalValidationMessage: string;

  /**
   * The error text to render: a consumer-supplied `errorMessage` always wins;
   * the component's own validation text fills in otherwise.
   */
  protected resolvedErrorMessage(): string;
  /** Shows error message when true. Set by validation or manually. */
  showError: boolean;

  /** True only when the component itself turned `showError` on. */
  protected readonly componentErrorShowing: boolean;

  /**
   * The error text to render: a consumer-supplied `errorMessage` always wins;
   * the component's own validation text fills in otherwise.
   */
  protected resolvedErrorMessage(): string;

  /**
   * Internal validation calls this instead of the `showError` setter, so a
   * user-set `showError` is never overwritten.
   */
  protected setComponentError(show: boolean): void;
  checkValidity(): boolean;
  reportValidity(): boolean;
  formResetCallback(): void;
}

/**
 * Mixin that makes an element a form-associated custom element with centralized
 * value, validity, and ARIA-association plumbing. Composes
 * {@link ReflectsAriaMixin}, so it also provides role/state reflection and id
 * generation. Use for form controls.
 *
 * Note: form controls should still declare their own
 * `static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }`
 * — the mixin intentionally does not set it, to avoid changing focus behavior on
 * non-form elements.
 */
export const FormControlMixin = <T extends Constructor<LitElement>>(
  Base: T,
) => {
  class FormControl extends ReflectsAriaMixin(Base) {
    static formAssociated = true;

    // Type-only declaration: concrete form controls declare `errorMessage`
    // as a public reactive property. The mixin never writes it, so a
    // consumer-supplied message survives validation.
    declare errorMessage?: string;

    private __internalValidationMessage = "";
    private _showError = false;
    private _errorSetByComponent = false;

    protected get internalValidationMessage(): string {
      return this.__internalValidationMessage;
    }

    protected set internalValidationMessage(message: string) {
      if (message === this.__internalValidationMessage) return;
      this.__internalValidationMessage = message;
      this.requestUpdate("internalValidationMessage");
    }

    protected resolvedErrorMessage(): string {
      return this.errorMessage || this.internalValidationMessage;
    }
    /** Shows error message when true. Set by validation or manually. */
    @property({ type: Boolean, reflect: true })
    get showError(): boolean {
      return this._showError;
    }

    set showError(value: boolean) {
      const oldValue = this._showError;
      this._showError = Boolean(value);
      this._errorSetByComponent = false;
      this.requestUpdate("showError", oldValue);
    }

    protected get componentErrorShowing(): boolean {
      return this._showError && this._errorSetByComponent;
    }

    // Internal validation uses this instead of the showError setter,
    // so a user-set showError is never overwritten.
    protected setComponentError(show: boolean): void {
      if (show) {
        if (this._showError) return;
        this.showError = true;
        this._errorSetByComponent = true;
      } else if (this._errorSetByComponent) {
        this.showError = false;
      }
    }

    protected setFormValue(value: FormValue): void {
      this.internals?.setFormValue(value ?? null);
    }

    protected setValidityFromState(
      flags: ValidityStateFlags,
      message?: string,
      anchor?: HTMLElement,
    ): void {
      const internals = this.internals;
      if (!internals) return;
      const invalid = Object.values(flags).some(Boolean);
      if (invalid) {
        internals.setValidity(flags, message ?? "Invalid value", anchor);
      } else {
        internals.setValidity({});
      }
      this.setHostAria("ariaInvalid", invalid ? "true" : "false");
    }

    protected clearValidity(): void {
      this.internals?.setValidity({});
      this.setHostAria("ariaInvalid", "false");
    }

    checkValidity(): boolean {
      return this.internals?.checkValidity() ?? true;
    }

    reportValidity(): boolean {
      return this.internals?.reportValidity() ?? true;
    }

    formResetCallback(): void {
      this.showError = false;
      this.internalValidationMessage = "";
      this.clearValidity();
    }
  }
  return FormControl as unknown as Constructor<FormControlInterface> & T;
};

/**
 * Concrete base class for form controls. Declared as a pure const so bundlers
 * tree-shake it out of packages that don't use it.
 */
export const NysFormControlElement = /*@__PURE__*/ FormControlMixin(LitElement);
