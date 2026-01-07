import { useState, useEffect } from "react";
import HeaderUserPage from "../Components/Headers/Header-UserPage";
import { getUserData, recharge } from "../Services/api";
import InvestmentDetail from "../Components/InvestmentDetailUser";
import { ChevronLeft, ChevronRight, TrendingUp, Wallet, Plus, X, Activity } from "lucide-react";

export default function Dashboard({ user }) {
    const [balance, setBalance] = useState(0);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [rechargeAmount, setRechargeAmount] = useState("");
    const [selectedInvestmentId, setSelectedInvestmentId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        if (!user) return;

        async function fetchData() {
            setLoading(true);
            try {
                const data = await getUserData(user.id);
                setBalance(data.balance);
                setActivities(data.activities || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [user]);

    const reloadUserData = async () => {
        try {
            const data = await getUserData(user.id);
            setBalance(data.balance);
            setActivities(data.activities || []);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRecharge = async () => {
        const amount = parseFloat(rechargeAmount);
        if (isNaN(amount) || amount <= 0 || amount > 1000) {
            alert("Informe um valor válido entre 1€ e 1000€");
            return;
        }

        try {
            await recharge(user.id, amount);
            alert(`✅ Recarregado com sucesso: +${amount}€`);
            setShowModal(false);
            setRechargeAmount("");
            await reloadUserData();
        } catch (err) {
            console.error(err);
            alert("❌ Erro ao recarregar");
        }
    };

    // Paginação
    const totalPages = Math.ceil(activities.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentActivities = activities.slice(startIndex, endIndex);

    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
    };

    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage(prev => prev - 1);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg font-medium">Carregando dados...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100">
            <HeaderUserPage user={user} />

            <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">

                    {/* Título de boas-vindas */}
                    <div className="mb-8 animate-fadeIn">
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">
                            Bem-vindo de volta, <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-600 to-emerald-600">{user?.name}</span>
                        </h1>
                        <p className="text-gray-600 text-lg">Gerencie seus investimentos e acompanhe seu portfólio</p>
                    </div>

                    {/* Cards superiores */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                        {/* CARD SALDO */}
                        <div className="lg:col-span-2 bg-linear-to-br from-teal-600 via-teal-700 to-emerald-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                            {/* Decoração de fundo */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                            
                            <div className="relative flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Wallet className="w-5 h-5 text-teal-200" />
                                        <p className="text-teal-100 font-semibold text-sm uppercase tracking-wider">
                                            Saldo disponível
                                        </p>
                                    </div>
                                    <h2 className="text-6xl md:text-7xl font-black text-white mb-6">
                                        €{(Number(balance) || 0).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                                    </h2>
                                    <button
                                        onClick={() => setShowModal(true)}
                                        className="group flex items-center gap-2 bg-white text-teal-700 font-bold px-8 py-4 rounded-2xl hover:bg-teal-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                                    >
                                        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                        Recarregar carteira
                                    </button>
                                </div>

                                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                                    <TrendingUp className="w-7 h-7 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* CARD INFO */}
                        <div className="bg-linear-to-br from-amber-400 via-amber-500 to-orange-500 rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                            
                            <div className="relative">
                                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                                    <span className="text-3xl">💡</span>
                                </div>
                                <p className="text-amber-900 font-bold text-sm mb-2">Você sabia?</p>
                                <p className="text-white font-semibold text-base leading-relaxed">
                                    A taxa de juros média dos nossos projetos é de <strong className="font-black text-lg">6,4%</strong>
                                </p>
                            </div>
                            <button className="relative bg-white text-amber-600 font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all mt-6 text-sm hover:scale-105">
                                VER TODOS OS PROJETOS
                            </button>
                        </div>
                    </div>

                    {/* Atividades recentes */}
                    <div className="bg-white rounded-3xl shadow-xl p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center">
                                    <Activity className="w-6 h-6 text-teal-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900">Atividades Recentes</h2>
                                    <p className="text-sm text-gray-500">Últimas {activities.length} transações</p>
                                </div>
                            </div>
                        </div>

                        {selectedInvestmentId ? (
                            <InvestmentDetail
                                userId={user.id}
                                investment={selectedInvestmentId}
                                onBack={() => setSelectedInvestmentId(null)}
                                onRemoved={reloadUserData}
                            />
                        ) : (
                            <>
                                {/* Lista de atividades */}
                                <div className="space-y-3">
                                    {currentActivities.length === 0 ? (
                                        <div className="text-center py-12">
                                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Activity className="w-10 h-10 text-gray-400" />
                                            </div>
                                            <p className="text-gray-500 font-medium">Nenhuma atividade ainda</p>
                                            <p className="text-gray-400 text-sm">Faça seu primeiro investimento!</p>
                                        </div>
                                    ) : (
                                        currentActivities.map((act, idx) => {
                                            const amountNum = Number(act.amount);
                                            const isInvestment = act.type === "investment";

                                            return (
                                                <div
                                                    key={idx}
                                                    className="group flex items-center justify-between p-5 rounded-2xl border-2 border-gray-100 hover:border-teal-200 hover:bg-teal-50/50 transition-all duration-300 cursor-pointer"
                                                    onClick={isInvestment ? () => setSelectedInvestmentId(act) : undefined}
                                                >
                                                    <div className="flex items-center gap-4 flex-1">
                                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${
                                                            isInvestment ? "bg-linear-to-br from-teal-400 to-teal-600" : "bg-linear-to-br from-amber-400 to-amber-600"
                                                        }`}>
                                                            <span className="text-2xl">{isInvestment ? "📈" : "💸"}</span>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-bold text-gray-900 truncate">{act.name}</p>
                                                            <p className="text-sm text-gray-600 truncate">{act.description}</p>
                                                            <p className="text-xs text-gray-400 mt-1">
                                                                {new Date(act.created_at).toLocaleDateString('pt-PT', {
                                                                    day: '2-digit',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit'
                                                                })}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3">
                                                        <span className={`font-black text-xl ${
                                                            isInvestment ? "text-red-600" : "text-green-600"
                                                        }`}>
                                                            {isInvestment ? "-" : "+"}€{amountNum.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}
                                                        </span>
                                                        {isInvestment && (
                                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>

                                {/* Paginação */}
                                {totalPages > 1 && (
                                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                                        <p className="text-sm text-gray-600">
                                            Mostrando <span className="font-bold">{startIndex + 1}-{Math.min(endIndex, activities.length)}</span> de <span className="font-bold">{activities.length}</span>
                                        </p>
                                        
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={goToPrevPage}
                                                disabled={currentPage === 1}
                                                className="p-2 rounded-xl border-2 border-gray-200 hover:border-teal-500 hover:bg-teal-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-transparent"
                                            >
                                                <ChevronLeft className="w-5 h-5 text-gray-600" />
                                            </button>

                                            <div className="flex items-center gap-1">
                                                {Array.from({ length: totalPages }).map((_, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => setCurrentPage(idx + 1)}
                                                        className={`w-10 h-10 rounded-xl font-bold transition-all ${
                                                            currentPage === idx + 1
                                                                ? "bg-teal-500 text-white shadow-lg scale-110"
                                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                        }`}
                                                    >
                                                        {idx + 1}
                                                    </button>
                                                ))}
                                            </div>

                                            <button
                                                onClick={goToNextPage}
                                                disabled={currentPage === totalPages}
                                                className="p-2 rounded-xl border-2 border-gray-200 hover:border-teal-500 hover:bg-teal-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-transparent"
                                            >
                                                <ChevronRight className="w-5 h-5 text-gray-600" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>

            {/* Modal de recarga */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-scaleIn">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-black text-gray-900">Recarregar Carteira</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                Valor da recarga
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xl">€</span>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={rechargeAmount}
                                    onChange={e => setRechargeAmount(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl text-xl font-bold focus:border-teal-500 focus:outline-none transition-colors"
                                    max={1000}
                                />
                            </div>
                            <p className="text-sm text-gray-500 mt-3">💡 Valor máximo: €1.000</p>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 px-6 py-4 rounded-2xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleRecharge}
                                className="flex-1 px-6 py-4 rounded-2xl bg-linear-to-r from-teal-500 to-emerald-500 text-white font-bold hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
                .animate-scaleIn {
                    animation: scaleIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}