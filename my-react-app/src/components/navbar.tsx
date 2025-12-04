import Logo from '../assets/JSH Logo.svg';

import { useState, useEffect } from 'react';

export default function Navbar() {
    const [currentTime, setCurrentTime] = useState('');
    const [currentDate, setCurrentDate] = useState('');

    const getCurrentTime = () => {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
    };

    const getCurrentDate = () => {
        const now = new Date();
        return now.toLocaleDateString('en-US', { 
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    useEffect(() => {
        // Set initial values
        setCurrentTime(getCurrentTime());
        setCurrentDate(getCurrentDate());

        // Update time every second
        const interval = setInterval(() => {
            setCurrentTime(getCurrentTime());
        }, 1000);

        // Update date every minute (to catch day changes)
        const dateInterval = setInterval(() => {
            setCurrentDate(getCurrentDate());
        }, 60000);

        // Cleanup intervals on unmount
        return () => {
            clearInterval(interval);
            clearInterval(dateInterval);
        };
    }, []);

    return (
        <nav className="bg-blue-900 text-white px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="text-red-500 text-3xl font-bold leading-none">
                            <img src={Logo} alt="JSH Logo" className="h-14 w-14" />
                        </div>
                    </div>
                    <div className="border-l border-white/30 pl-3">
                        <div className="text-sm font-semibold">Theatre Management System</div>
                        <div className="text-xs text-blue-200">
                            Johannesburg Surgical Hospital - {currentDate}
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="text-right">
                <div className="text-xs text-blue-200">Current Time</div>
                <div className="text-lg font-semibold">{currentTime}</div>
            </div>
        </nav>
    );
}