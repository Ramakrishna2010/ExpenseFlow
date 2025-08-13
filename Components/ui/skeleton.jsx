import React from "react";

const Skeleton = React.forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`animate-pulse rounded-xl bg-slate-200 ${className}`}
    {...props}
  />
));
Skeleton.displayName = "Skeleton";

export { Skeleton };