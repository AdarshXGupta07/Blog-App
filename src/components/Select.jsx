import React from "react";

function Select(
  {
    options,
    label,
    className = "",
    ...props
  },
  ref
) {
  const id = React.useId();

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="block mb-1 font-medium text-gray-300"
        >
          {label}
        </label>
      )}

      <select
        {...props} 
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-gray-800 text-white outline-none focus:bg-gray-700 focus:ring-2 focus:ring-blue-500 duration-200 border border-gray-700 w-full ${className}`}
      >
        {options?.map((option) => (
          <option key={typeof option === 'string' ? option : option.value} value={typeof option === 'string' ? option : option.value}>
            {typeof option === 'string' ? option : option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default React.forwardRef(Select);
