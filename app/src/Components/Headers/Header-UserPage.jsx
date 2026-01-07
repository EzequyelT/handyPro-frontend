import { useState } from "react";
import { Home, TrendingUp, User, LogOut, X, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function HeaderUserPage({ user }) {
    const [showModal, setShowModal] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const navigate = useNavigate();
    
    return (
        <>
            {/* HEADER */}
            <header className="fixed top-0 left-0 w-full z-40 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700/50 backdrop-blur">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">

                        {/* LOGO */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-linear-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-black text-xl">H</span>
                            </div>
                            <h1 className="text-xl font-black text-white tracking-tight">
                                Handy's <span className="text-teal-400">Pro</span>
                            </h1>
                        </div>

                        {/* DESKTOP NAV */}
                        <div className="hidden md:flex items-center gap-6">
                            <nav className="flex items-center gap-6">
                                <button onClick={() => navigate("/dashboard")} className="nav-link">
                                    <Home className="w-5 h-5" />
                                    Home
                                </button>
                                <button onClick={() => navigate("/InvestmentsAvailable")} className="nav-link">
                                    <TrendingUp className="w-5 h-5" />
                                    Investir
                                </button>
                            </nav>

                            {/* USER */}
                            <button
                                onClick={() => setShowModal(true)}
                                className="flex items-center gap-3 bg-gray-800/60 hover:bg-gray-700/60 px-4 py-2 rounded-xl border border-gray-700 transition-all"
                            >
                                <div className="w-9 h-9 bg-linear-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
                                    <User className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-white font-semibold">
                                    {user.name}
                                </span>
                            </button>
                        </div>

                        {/* MOBILE MENU BUTTON */}
                        <button
                            className="md:hidden text-gray-300 hover:text-white transition"
                            onClick={() => setMobileMenu(true)}
                        >
                            <Menu className="w-7 h-7" />
                        </button>
                    </div>
                </div>
            </header>

            {/* MOBILE MENU */}
            {mobileMenu && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
                    <div
                        className="absolute right-0 top-0 h-full w-72 bg-gray-900 p-6 animate-slideIn"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-white font-bold text-lg">Menu</h2>
                            <button onClick={() => setMobileMenu(false)}>
                                <X className="text-gray-400 hover:text-white" />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-6">
                            <button onClick={() => navigate("/dashboard")} className="mobile-link">
                                <Home className="w-5 h-5" /> Home
                            </button>
                            <button onClick={() => navigate("/InvestmentsAvailable")} className="mobile-link">
                                <TrendingUp className="w-5 h-5" /> Investir
                            </button>
                        </nav>

                        <div className="mt-10 pt-6 border-t border-gray-700">
                            <button
                                onClick={() => {
                                    setMobileMenu(false);
                                    setShowModal(true);
                                }}
                                className="flex items-center gap-3 text-white font-semibold"
                            >
                                <User className="w-5 h-5" />
                                {user.name}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* USER MODAL */}
            {showModal && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl animate-scaleFade"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-gray-900">Conta</h2>
                            <button onClick={() => setShowModal(false)}>
                                <X className="text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>

                        <div className="flex items-center gap-4 mb-8 p-4 bg-gray-100 rounded-2xl">
                            <div className="w-14 h-14 bg-linear-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
                                <User className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">{user.name}</p>
                                <p className="text-sm text-gray-500">Investidor</p>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setShowModal(false);
                                navigate("/");
                            }}
                            className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-bold transition"
                        >
                            <LogOut className="w-5 h-5" />
                            Terminar Sessão
                        </button>
                    </div>
                </div>
            )}

            {/* STYLES */}
            <style jsx>{`
                .nav-link {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: #d1d5db;
                    font-weight: 500;
                    transition: all 0.25s ease;
                }
                .nav-link:hover {
                    color: #2dd4bf;
                    transform: translateY(-1px);
                }
                .mobile-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #e5e7eb;
                    font-size: 1.1rem;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slideIn {
                    animation: slideIn 0.25s ease-out;
                }
                @keyframes scaleFade {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-scaleFade {
                    animation: scaleFade 0.25s ease-out;
                }
            `}</style>
        </>
    );
}
