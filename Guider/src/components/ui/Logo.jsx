import { Compass } from "lucide-react";
import React from "react";

function Logo({ color }) {
  return (
    <div className={`flex items-center gap-gutter-sm ${color === 'dark' ? 'text-primary' : 'text-on-primary'}`}>
      {/* Logo Icon */}
      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary dark:bg-brand-sky">
        <Compass className="w-6 h-6 text-white dark:text-dark-on-primary" />
      </div>

      <span className="font-headline text-headline-sm text-current whitespace-nowrap">
        Guider
      </span>
    </div>
  );
}

export default Logo;
