import React, { useState } from "react";
import { login as setLogin } from "../store/Authstore";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input, Logo } from "./index";
import authService from "../appwrite/auth";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { isConfigured } from "../conf/conf";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const create = async (data) => {
    setError("");
    setLoading(true);

    // Check if Appwrite is configured
    if (!isConfigured) {
      setError("Appwrite is not configured. Please update your .env file with actual Appwrite credentials. Visit /test for setup instructions.");
      setLoading(false);
      return;
    }

    try {
      const account = await authService.createAccount(data.email, data.password, data.name);
      if (account) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(setLogin({ userData }));
        navigate("/");
      }
    } catch (error) {
      setError(error.message || "Failed to create account. Please try again.");
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-hero-pattern p-4">
      <div className="w-full max-w-md animate-fade-in-up">
        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="glass-card rounded-2xl p-8 shadow-2xl">
          {/* Logo with animation */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 animate-pulse-slow"></div>
              <div className="relative">
                <Logo width="120px" />
              </div>
            </div>
          </div>

          {/* Title with gradient */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold gradient-text mb-2">
              Join MegaBlog Today
            </h2>
            <p className="text-neutral-400 text-sm">Create your account to start sharing your thoughts</p>
          </div>

          {/* Login Link */}
          <div className="text-center mb-6">
            <p className="text-neutral-400 text-sm">
              Already have an account?&nbsp;
              <Link
                to="/login"
                className="font-medium text-primary-400 hover:text-primary-300 transition-all duration-200 hover:underline hover:scale-105 inline-block"
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-error-500/10 border border-error-500/20 rounded-lg animate-shake">
              <p className="text-error-400 text-sm text-center flex items-center justify-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(create)} className="space-y-6">
            <div className="space-y-5">
              <div className="form-group">
                <Input
                  label="Full Name"
                  placeholder="Enter your full name"
                  {...register("name", {
                    required: "Full name is required",
                    minLength: {
                      value: 2,
                      message: "Full name must be at least 2 characters long"
                    }
                  })}
                />
                {errors.name && (
                  <p className="form-error">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="form-group">
                <Input
                  label="Email Address"
                  placeholder="Enter your email address"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    validate: {
                      matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Please enter a valid email address",
                    }
                  })}
                />
                {errors.email && (
                  <p className="form-error">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="form-group">
                <Input
                  label="Password"
                  type="password"
                  placeholder="Create a strong password"
                  showPasswordToggle={true}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters long"
                    },
                    validate: {
                      hasUpperCase: (value) => /[A-Z]/.test(value) || "Password must contain at least one uppercase letter",
                      hasLowerCase: (value) => /[a-z]/.test(value) || "Password must contain at least one lowercase letter",
                      hasNumber: (value) => /\d/.test(value) || "Password must contain at least one number",
                    }
                  })}
                />
                {errors.password && (
                  <p className="form-error">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="loading-spinner w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-neutral-500">
              By creating an account, you agree to our{" "}
              <span className="text-primary-400 hover:text-primary-300 cursor-pointer transition-colors">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-primary-400 hover:text-primary-300 cursor-pointer transition-colors">
                Privacy Policy
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;