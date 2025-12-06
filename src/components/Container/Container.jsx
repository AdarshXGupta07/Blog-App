import React from 'react'

function Container({
    children,
    className = "",
    size = "default", // xs, sm, md, lg, xl, full
    padding = "default", // none, sm, default, lg, xl
    centered = false,
    ...props
}) {
    const sizes = {
        xs: "max-w-screen-sm",
        sm: "max-w-screen-md",
        default: "max-w-screen-lg",
        lg: "max-w-screen-xl",
        xl: "max-w-screen-2xl",
        full: "max-w-full"
    };

    const paddings = {
        none: "px-0",
        sm: "px-4 sm:px-6",
        default: "px-4 sm:px-6 lg:px-8",
        lg: "px-6 sm:px-8 lg:px-12 xl:px-16",
        xl: "px-8 sm:px-12 lg:px-16 xl:px-20"
    };

    const sizeClass = sizes[size] || sizes.default;
    const paddingClass = paddings[padding] || paddings.default;

    const containerClasses = `container mx-auto w-full ${sizeClass} ${paddingClass} ${centered ? 'flex items-center justify-center min-h-screen' : ''} ${className}`;

    return (
        <div className={containerClasses} {...props}>
            {children}
        </div>
    );
}

export default Container