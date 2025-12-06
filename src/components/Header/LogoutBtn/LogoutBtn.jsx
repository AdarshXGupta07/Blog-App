import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../../store/Authstore";
import authService from "../../../appwrite/auth";

function LogoutBtn() {
    const dispatch = useDispatch();

    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout());
        });
    };

    return (
        <button
            onClick={logoutHandler}
            className="btn-danger text-sm px-4 py-2 flex items-center space-x-2 transition-all duration-200 hover:shadow-lg hover:shadow-error-500/25"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="hidden sm:inline">Logout</span>
        </button>
    );
}

export default LogoutBtn;