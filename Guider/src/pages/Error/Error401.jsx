import React from "react";
import Footer from "../../components/Footer";
import { NavLink } from "react-router-dom";

function Error401() {
  return (
    <>
      <main className="flex-1 flex items-center justify-center px-gutter-xl py-section-lg my-16">
        <div className="w-full max-w-3xl bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <h1
            className="font-display text-display-lg text-on-surface text-balance"
            data-design-text-token="display-lg"
          >
            Sign In to Continue
          </h1>
          <p
            className="font-body text-body-lg text-on-surface-variant max-w-prose my-2 text-pretty"
            data-design-text-token="body-lg"
          >
            Your session has expired or you need to be signed in to view this
            page. Log in to your Guider account to pick up right where you left
            off.
          </p>
          <div className="w-full flex flex-wrap items-center justify-center gap-gutter-md pt-1">
            <NavLink
              to="/login"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md">
                login
              </span>
              <span data-design-text-token="label-lg">Log In to Guider</span>
            </NavLink>
            <NavLink
              to="/signup"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md">
                person_add
              </span>
              <span data-design-text-token="label-lg">Create an Account</span>
            </NavLink>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Error401;
