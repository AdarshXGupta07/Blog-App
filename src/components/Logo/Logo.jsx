import React from "react";

function Logo({width='100px'}){
    return(
        <div className="flex items-center space-x-2" style={{width}}>
            <div className="relative">
                {/* Logo icon with gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg blur opacity-75 animate-pulse-slow"></div>
                <div className="relative bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg p-2 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                </div>
            </div>
            <span className="text-xl font-bold gradient-text tracking-wide">
                MegaBlog
            </span>
        </div>
    )
}

export default Logo