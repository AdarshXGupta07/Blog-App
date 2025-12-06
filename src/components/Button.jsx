import React from "react";

function Button({
    children,
    type = "button",
    className = "",
    variant = "primary", // primary, secondary, danger, outline, ghost
    size = "md", // sm, md, lg, xl
    bgColor = "",
    textColor = "",
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    ...props
}){
    const baseClasses = "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white shadow-lg hover:shadow-primary-500/25 hover:scale-105 active:scale-95",
        secondary: "bg-neutral-700 hover:bg-neutral-600 text-white shadow-lg hover:shadow-neutral-500/25 hover:scale-105 active:scale-95",
        danger: "bg-gradient-to-r from-error-600 to-error-700 hover:from-error-700 hover:to-error-800 text-white shadow-lg hover:shadow-error-500/25 hover:scale-105 active:scale-95",
        outline: "border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white shadow-lg hover:shadow-primary-500/25 hover:scale-105 active:scale-95",
        ghost: "text-primary-500 hover:bg-primary-500/10 hover:text-primary-400 hover:scale-105 active:scale-95",
        success: "bg-gradient-to-r from-success-600 to-success-700 hover:from-success-700 hover:to-success-800 text-white shadow-lg hover:shadow-success-500/25 hover:scale-105 active:scale-95",
        warning: "bg-gradient-to-r from-warning-600 to-warning-700 hover:from-warning-700 hover:to-warning-800 text-white shadow-lg hover:shadow-warning-500/25 hover:scale-105 active:scale-95"
    };

    const sizes = {
        sm: "px-3 py-2 text-sm",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
        xl: "px-10 py-5 text-lg"
    };

    const variantClasses = variants[variant] || variants.primary;
    const sizeClasses = sizes[size] || sizes.md;

    const buttonClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${bgColor} ${textColor} ${className}`;

    return (
        <button
            className={buttonClasses}
            type={type}
            disabled={disabled || loading}
            aria-disabled={disabled || loading}
            {...props}
        >
            {loading && (
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            )}

            {!loading && leftIcon && (
                <span className="flex-shrink-0">{leftIcon}</span>
            )}

            <span className="flex-shrink-0">
                {loading ? (props.loadingText || "Loading...") : children}
            </span>

            {!loading && rightIcon && (
                <span className="flex-shrink-0">{rightIcon}</span>
            )}
        </button>
    );
}

export default Button;