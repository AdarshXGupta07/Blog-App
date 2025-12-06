import React, { useState } from "react";

const Input = React.forwardRef( function Input({
    label,
    type="text",
    className="",
    variant = "default", // default, filled, outlined, underlined
    size = "md", // sm, md, lg
    error,
    success,
    disabled = false,
    required = false,
    leftIcon,
    rightIcon,
    showPasswordToggle = false,
    ...props
},ref) {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const id = React.useId();

    const baseClasses = "w-full text-white placeholder:text-neutral-400 outline-none transition-all duration-300 backdrop-blur-sm border-2 rounded-lg";

    const variants = {
        default: "bg-neutral-800/50 border-neutral-600 hover:border-neutral-500 hover:bg-neutral-700/30 focus:bg-neutral-700/50 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:shadow-lg focus:shadow-primary-500/10",
        filled: "bg-neutral-700/50 border-neutral-600 hover:border-neutral-500 hover:bg-neutral-600/50 focus:bg-neutral-600/50 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
        outlined: "bg-transparent border-neutral-600 hover:border-neutral-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
        underlined: "bg-transparent border-0 border-b-2 border-neutral-600 hover:border-neutral-500 focus:border-primary-500 focus:ring-0 rounded-none px-0 pb-2"
    };

    const sizes = {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-3 text-sm",
        lg: "px-5 py-4 text-base"
    };

    const errorClasses = error ? "border-error-500 focus:border-error-500 focus:ring-error-500/20 focus:shadow-error-500/10" : "";
    const successClasses = success ? "border-success-500 focus:border-success-500 focus:ring-success-500/20 focus:shadow-success-500/10" : "";

    const variantClasses = variants[variant] || variants.default;
    const sizeClasses = sizes[size] || sizes.md;

    const inputClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${errorClasses} ${successClasses} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className='w-full group'>
            {label && (
                <label
                    htmlFor={id}
                    className={`block mb-2 text-sm font-medium transition-colors duration-200 ${
                        error ? 'text-error-400' : success ? 'text-success-400' : 'text-neutral-300 group-focus-within:text-primary-400'
                    } ${disabled ? 'opacity-50' : ''}`}
                >
                    {label}
                    {required && <span className="text-error-400 ml-1">*</span>}
                </label>
            )}

            <div className={`relative ${variant === 'underlined' ? '' : 'rounded-lg'}`}>
                {leftIcon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500 pointer-events-none">
                        {leftIcon}
                    </div>
                )}

                <input
                    type={showPasswordToggle && type === 'password' ? (showPassword ? 'text' : 'password') : type}
                    className={`${inputClasses} ${leftIcon ? 'pl-10' : ''} ${rightIcon || (showPasswordToggle && type === 'password') ? 'pr-10' : ''}`}
                    ref={ref}
                    id={id}
                    disabled={disabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />

                {/* Right side icons */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                    {showPasswordToggle && type === 'password' && (
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="text-neutral-500 hover:text-neutral-400 transition-colors duration-200 focus:outline-none focus:text-neutral-300"
                            tabIndex={-1}
                        >
                            {showPassword ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            )}
                        </button>
                    )}

                    {rightIcon && !showPasswordToggle && (
                        <div className="text-neutral-500 pointer-events-none">
                            {rightIcon}
                        </div>
                    )}
                </div>

                {/* Focus indicator */}
                {variant !== 'underlined' && (
                    <div className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-300 ${isFocused ? 'w-full' : 'group-hover:w-full'}`}></div>
                )}
            </div>

            {/* Helper text or error message */}
            {(error || success || props.helperText) && (
                <div className={`mt-2 text-xs flex items-center gap-1 ${
                    error ? 'text-error-400' : success ? 'text-success-400' : 'text-neutral-500'
                }`}>
                    {error && (
                        <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                    {success && !error && (
                        <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                    {error || success || props.helperText}
                </div>
            )}
        </div>
    )
});

export default Input;