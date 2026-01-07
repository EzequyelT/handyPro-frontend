import { useEffect, useState } from "react";
import { getInvestments } from "../Services/adminController";
import EditInvestmentModal from "../Components/Modal/EditInvestmentModal";
import DeleteInvestmentModal from "../Components/Modal/DeleteInvestmentModal";
import { useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2, TrendingUp, MapPin, Calendar, DollarSign, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
    const [investments, setInvestments] = useState([]);
    const [editItem, setEditItem] = useState(null);
    const [deleteItem, setDeleteItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await getInvestments();
            setInvestments(data);
        } catch (error) {
            console.error("Erro ao carregar investimentos:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg font-medium">Carregando painel...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-6 sm:py-8 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 sm:mb-8 animate-slideDown">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                            Painel <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">Admin</span>
                        </h1>
                        <p className="text-gray-600 text-sm sm:text-base">Gerencie todos os projetos da plataforma</p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/create")}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold px-5 sm:px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm sm:text-base"
                    >
                        <Plus className="w-5 h-5" />
                        Criar Projeto
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center animate-float">
                                <TrendingUp className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold">Total de Projetos</p>
                                <p className="text-2xl sm:text-3xl font-black text-gray-900 animate-countUp">{investments.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '0.2s' }}>
                                <DollarSign className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold">Financiamento Total</p>
                                <p className="text-xl sm:text-2xl font-black text-gray-900 animate-countUp">
                                    €{investments.reduce((acc, inv) => acc + parseFloat(inv.target_amount), 0).toLocaleString('pt-PT')}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '0.4s' }}>
                                <Calendar className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold">Projetos Ativos</p>
                                <p className="text-2xl sm:text-3xl font-black text-gray-900 animate-countUp">
                                    {investments.filter(inv => new Date(inv.end_date) > new Date()).length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Investments Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {investments.map((inv, idx) => {
                        const progress = Math.min((parseFloat(inv.funded_amount) / parseFloat(inv.target_amount)) * 100, 100);
                        const daysLeft = Math.max(Math.ceil((new Date(inv.end_date) - new Date()) / (1000 * 60 * 60 * 24)), 0);

                        return (
                            <div 
                                key={inv.id} 
                                className="bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-scaleIn"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                {/* Image */}
                                {inv.image ? (
                                    <div className="relative h-40 sm:h-48 overflow-hidden group">
                                        <img
                                            src={`http://localhost/api/${inv.image.replace(/^\/?images\//, 'images/')}`}
                                            alt={inv.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 px-3 py-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full text-xs font-bold shadow-lg animate-pulse">
                                            {inv.risk_rating}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-40 sm:h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                        <BarChart3 className="w-12 h-12 text-gray-400 animate-pulse" />
                                    </div>
                                )}

                                {/* Content */}
                                <div className="p-4 sm:p-6">
                                    <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2 line-clamp-2 hover:text-teal-600 transition-colors">
                                        {inv.name}
                                    </h3>

                                    <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                                        <MapPin className="w-4 h-4 flex-shrink-0" />
                                        <span className="truncate">{inv.location}</span>
                                    </div>

                                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">{inv.short_description}</p>

                                    {/* Progress */}
                                    <div className="mb-3 sm:mb-4">
                                        <div className="flex justify-between text-xs sm:text-sm font-semibold mb-2">
                                            <span className="text-teal-600">{progress.toFixed(0)}%</span>
                                            <span className="text-gray-500">€{parseFloat(inv.target_amount).toLocaleString('pt-PT')}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                            <div
                                                className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full transition-all duration-1000 animate-progressBar"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4 text-center">
                                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl p-2 hover:from-teal-50 hover:to-teal-100 transition-all">
                                            <p className="text-xs text-gray-500">Juros</p>
                                            <p className="font-bold text-sm sm:text-base text-teal-600">{inv.annual_interest}%</p>
                                        </div>
                                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl p-2 hover:from-blue-50 hover:to-blue-100 transition-all">
                                            <p className="text-xs text-gray-500">Prazo</p>
                                            <p className="font-bold text-sm sm:text-base text-gray-900">{inv.duration_years}a</p>
                                        </div>
                                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl p-2 hover:from-amber-50 hover:to-amber-100 transition-all">
                                            <p className="text-xs text-gray-500">Restam</p>
                                            <p className="font-bold text-sm sm:text-base text-gray-900">{daysLeft}d</p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setEditItem(inv)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 font-semibold py-2 sm:py-2.5 rounded-lg sm:rounded-xl hover:bg-blue-100 hover:scale-105 transition-all text-xs sm:text-sm"
                                        >
                                            <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => setDeleteItem(inv)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-2 sm:py-2.5 rounded-lg sm:rounded-xl hover:bg-red-100 hover:scale-105 transition-all text-xs sm:text-sm"
                                        >
                                            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            Remover
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Empty State */}
                {investments.length === 0 && (
                    <div className="text-center py-16 sm:py-20 px-4 animate-fadeIn">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                            <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Nenhum projeto criado</h3>
                        <p className="text-gray-600 mb-6 text-sm sm:text-base">Comece criando seu primeiro projeto</p>
                        <button
                            onClick={() => navigate("/admin/create")}
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm sm:text-base"
                        >
                            <Plus className="w-5 h-5" />
                            Criar Primeiro Projeto
                        </button>
                    </div>
                )}
            </div>

            {/* Modals */}
            {editItem && (
                <EditInvestmentModal
                    investment={editItem}
                    onClose={() => setEditItem(null)}
                    onSaved={loadData}
                />
            )}

            {deleteItem && (
                <DeleteInvestmentModal
                    investment={deleteItem}
                    onClose={() => setDeleteItem(null)}
                    onDeleted={loadData}
                />
            )}

            {/* Keyframes e Animações */}
            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }

                @keyframes countUp {
                    from {
                        opacity: 0;
                        transform: scale(0.5);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                @keyframes progressBar {
                    from {
                        width: 0%;
                    }
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                .animate-slideDown {
                    animation: slideDown 0.6s ease-out;
                }

                .animate-fadeInUp {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                }

                .animate-scaleIn {
                    animation: scaleIn 0.5s ease-out forwards;
                    opacity: 0;
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }

                .animate-countUp {
                    animation: countUp 0.6s ease-out;
                }

                .animate-progressBar {
                    animation: progressBar 1.5s ease-out;
                }

                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-out;
                }

                /* Smooth transitions */
                * {
                    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
                }
            `}</style>
        </div>
    );
}