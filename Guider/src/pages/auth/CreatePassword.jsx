import React from "react";
import Logo from "../../components/ui/Logo";
import { NavLink } from "react-router-dom";

function CreatePassword() {
  return (
    <>
      <header className="bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl h-16 flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-gutter-sm"
          >
            <Logo color={'dark'} />
          </NavLink>
          <NavLink
            to="/login"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md">
              arrow_back
            </span>
            <span data-design-text-token="label-lg">Back to Login</span>
          </NavLink>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-gutter-xl">
        <div className="w-full max-w-lg">
          {/* Create New Password Form Card */}
          <section
            id="panel-create-pw"
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md"></div>
              <h1
                className="font-headline text-headline-lg text-on-surface text-balance"
                data-design-text-token="headline-lg"
              >
                Create New Password
              </h1>
              <p
                className="font-body text-body-md text-on-surface-variant text-pretty"
                data-design-text-token="body-md"
              >
                Choose a strong new password for your Guider account (
                <span
                  className="text-on-surface"
                  data-design-text-token="body-md"
                >
                  nadia.hassan@guider.eg
                </span>
                ).
              </p>
            </div>
            <form
              id="create-pw-form"
              className="flex flex-col gap-gutter-md"
              noValidate=""
            >
              {/* New Password */}
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="new-password"
                  className="font-label text-label-lg text-on-surface"
                  data-design-text-token="label-lg"
                >
                  New Password{" "}
                  <span
                    className="text-error"
                    data-design-text-token="label-lg"
                  >
                    *
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="new-password"
                    type="password"
                    required=""
                    autoComplete="new-password"
                    placeholder="Enter your new password"
                    className="w-full pl-3 pr-10 py-2.5 rounded border border-outline bg-surface-container-lowest font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                  <button
                    type="button"
                    data-target="new-password"
                    aria-label="Show new password"
                    className="pw-toggle absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      visibility
                    </span>
                  </button>
                </div>
                <p
                  id="new-pw-error"
                  className="hidden font-body text-body-sm text-error"
                  data-design-text-token="body-sm"
                >
                  Please meet all password requirements below.
                </p>
              </div>
              {/* Strength Meter & Requirements */}
              {/* Confirm New Password */}
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="confirm-password"
                  className="font-label text-label-lg text-on-surface"
                  data-design-text-token="label-lg"
                >
                  Confirm New Password{" "}
                  <span
                    className="text-error"
                    data-design-text-token="label-lg"
                  >
                    *
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="confirm-password"
                    type="password"
                    required=""
                    autoComplete="new-password"
                    placeholder="Re-enter your new password"
                    className="w-full pl-3 pr-10 py-2.5 rounded border border-outline bg-surface-container-lowest font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                  <button
                    type="button"
                    data-target="confirm-password"
                    aria-label="Show confirm password"
                    className="pw-toggle absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      visibility
                    </span>
                  </button>
                </div>
                <p
                  id="confirm-pw-error"
                  className="hidden font-body text-body-sm text-error"
                  data-design-text-token="body-sm"
                >
                  Passwords do not match. Please re-enter both fields.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-sm pt-1">
                <button
                  type="submit"
                  className="w-full py-3 px-gutter-lg rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change"
                  data-design-text-token="label-lg"
                >
                  Update Password
                </button>
                <NavLink
                  to="/login"
                  className="w-full py-2.5 px-gutter-lg rounded border border-outline-variant bg-surface-container-lowest text-center font-label text-label-lg text-primary hover:bg-surface-container-low transition-colors duration-state-change"
                  data-design-text-token="label-lg"
                >
                  Cancel and Return to Login
                </NavLink>
              </div>
            </form>
          </section>
          {/* Success Confirmation Card */}
          <section
            id="panel-success"
            className="hidden bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-md"
          >
            <span className="w-14 h-14 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
              <span
                className="material-symbols-outlined text-headline-lg"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                check_circle
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h1
                className="font-headline text-headline-lg text-on-surface text-balance"
                data-design-text-token="headline-lg"
              >
                Password Updated!
              </h1>
              <p
                className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty"
                data-design-text-token="body-md"
              >
                Your Guider password has been changed. You can now sign in with
                your new credentials.
              </p>
            </div>
            <NavLink
              to="/login"
              className="w-full py-3 px-gutter-lg rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change"
              data-design-text-token="label-lg"
            >
              Continue to Login
            </NavLink>
          </section>
        </div>
      </main>
    </>
  );
}

export default CreatePassword;
