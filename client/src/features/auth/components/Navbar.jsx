import { useContext, useEffect, useState } from 'react';
import {  useNavigate, useLocation } from 'react-router';
import { AuthContext } from '../auth.context';
import { logout as logoutApi } from '../services/auth.api';

const Navbar = () => {
    const { user, setUser } = useContext(AuthContext);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await logoutApi();
            setUser(null);
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleNavigation = (sectionId) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
        setIsMobileMenuOpen(false);
    };

    const scrollToTop = () => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 shadow-lg' 
                : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo Section */}
                    <div className="shrink-0">
                        <button 
                            onClick={scrollToTop}
                            className="text-2xl font-bold bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                        >
                            CareerForge
                        </button>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-1">
                        <button
                            onClick={scrollToTop}
                            className="px-4 py-2 text-sm font-medium text-white hover:text-pink-400 transition-colors rounded-lg hover:bg-white/5"
                        >
                            Home
                        </button>
                        <button
                            onClick={() => handleNavigation('about')}
                            className="px-4 py-2 text-sm font-medium text-white hover:text-pink-400 transition-colors rounded-lg hover:bg-white/5"
                        >
                            About
                        </button>
                        <button
                            onClick={() => navigate('/pricing')}
                            className="px-4 py-2 text-sm font-medium text-white hover:text-pink-400 transition-colors rounded-lg hover:bg-white/5"
                        >
                            Pricing
                        </button>
                        <button
                            onClick={() => navigate('/resume-template')}
                            className="px-4 py-2 text-sm font-medium text-white hover:text-pink-400 transition-colors rounded-lg hover:bg-white/5"
                        >
                            Templates
                        </button>
                    </div>

                    {/* Desktop Right Section */}
                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-linear-to-r from-pink-500/10 to-purple-500/10 rounded-full border border-pink-500/20">
                                    <div className="w-8 h-8 rounded-full bg-linear-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                                        <span className="text-sm font-semibold text-white">
                                            {user.userName?.charAt(0).toUpperCase() || 'U'}
                                        </span>
                                    </div>
                                    <span className="text-sm font-medium text-white">
                                        Hi {user.userName?.split(' ')[0] || 'User'}
                                    </span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all border border-red-500/20 hover:border-red-500/40"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="px-6 py-2 bg-linear-to-r from-pink-500 to-purple-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
                            >
                                Login
                            </button>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-pink-400 focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isMobileMenuOpen ? (
                                    <path d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-900/95 backdrop-blur-xl border-t border-slate-700">
                            <button
                                onClick={scrollToTop}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-white hover:text-pink-400 hover:bg-white/5 rounded-lg transition-colors"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => handleNavigation('about')}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-white hover:text-pink-400 hover:bg-white/5 rounded-lg transition-colors"
                            >
                                About
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/pricing');
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-white hover:text-pink-400 hover:bg-white/5 rounded-lg transition-colors"
                            >
                                Pricing
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/resume-template');
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block w-full text-left px-3 py-2 text-base font-medium text-white hover:text-pink-400 hover:bg-white/5 rounded-lg transition-colors"
                            >
                                Templates
                            </button>
                            <div className="pt-4 border-t border-slate-700">
                                {user ? (
                                    <div className="space-y-2">
                                        <div className="flex items-center space-x-2 px-3 py-2 bg-linear-to-r from-pink-500/10 to-purple-500/10 rounded-lg">
                                            <div className="w-8 h-8 rounded-full bg-linear-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                                                <span className="text-sm font-semibold text-white">
                                                    {user.userName?.charAt(0).toUpperCase() || 'U'}
                                                </span>
                                            </div>
                                            <span className="text-sm font-medium text-white">
                                                Hi {user.userName?.split(' ')[0] || 'User'}
                                            </span>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full px-4 py-2 text-sm font-medium text-white bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => {
                                            navigate('/login');
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="w-full px-4 py-2 bg-linear-to-r from-pink-500 to-purple-500 rounded-lg text-white font-medium"
                                    >
                                        Login
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;