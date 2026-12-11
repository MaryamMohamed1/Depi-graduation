import React from "react";
import { NavLink } from "react-router-dom";
import Footer from "../../components/Footer";

function Error404() {
  return (
    <>
    <main className="flex-1 flex items-center justify-center px-gutter-xl py-section-lg my-20">
      <div className="w-full max-w-3xl flex flex-col items-center text-center gap-gutter-xl">
        {/* 404 Hero Block */}
        <div className="flex flex-col items-center gap-gutter-md">
          <h1
            className="font-display text-display-lg text-on-surface text-balance"
            data-design-text-token="display-lg"
            >
            Looks Like You Wandered Off the Map
          </h1>
          <p
            className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
            data-design-text-token="body-lg"
            >
            We couldn't find the page you're looking for. It may have moved,
            expired, or the link might have a typo.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-1">
            <NavLink
              to="/"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change"
              >
              <span className="material-symbols-outlined text-title-md">
                home
              </span>
              <span data-design-text-token="label-lg">Back to Home</span>
            </NavLink>
            <NavLink
              to="/explore"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
              >
              <span className="material-symbols-outlined text-title-md">
                travel_explore
              </span>
              <span data-design-text-token="label-lg">
                Explore Destinations
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </main>
<Footer />
                </>
  );
}

export default Error404;
