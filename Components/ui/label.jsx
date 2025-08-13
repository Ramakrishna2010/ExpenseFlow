import React from "react";

const Label = React.forwardRef(({ 
  className = "", 
  children,
  required = false,
  ...props 
}, ref) => {
  const baseClasses = "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700";
  const classes = `${baseClasses} ${className}`;
  
  return (
    <label
      className={classes}
      ref={ref}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
});

Label.displayName = "Label";

export { Label };