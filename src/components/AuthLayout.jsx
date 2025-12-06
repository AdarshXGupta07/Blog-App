import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import React from "react";

export default function AuthLayout({ children, authentication = true }) {
    const navigate = useNavigate();
    const authStatus = useSelector((state) => state.auth.status);

    console.log("AuthLayout - authentication:", authentication, "authStatus:", authStatus);

    const [loader, setLoader] = useState(true);
    
    useEffect(() => {
        if (authentication && authStatus === false) {
            console.log("AuthLayout: Redirecting to login (user not authenticated)");
            navigate("/login");
        } else if (!authentication && authStatus === true) {
            console.log("AuthLayout: Redirecting to home (user already authenticated)");
            navigate("/");
        } else {
            console.log("AuthLayout: Allowing access");
        }
        setLoader(false);
    }, [authStatus, navigate, authentication]);
    
    return loader ? (
        <div className="flex justify-center items-center min-h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-gray-400">Loading...</p>
            </div>
        </div>
    ) : (
        <>{children}</>
    );
}