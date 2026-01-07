import { useState } from "react";
import { useInvestments } from "../hooks/useInvestments";
import { useNavigate } from "react-router-dom";
import InvestmentCard from "../Components/InvestmentCard";
import HeaderUserPage from "../Components/Headers/Header-UserPage";
import { Search, SlidersHorizontal, TrendingUp, Clock, Target, Sparkles } from "lucide-react";

export default function AllInvestmentsPage({ user = null }) {
    const { investments, loading, error } = useInvestments();
    const [selectedCategory, setSelectedCategory] = useState("Todos");
    const [sortBy, setSortBy] = useState("featured");
    const [searchTerm, setSearchTerm] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const navigate = useNavigate();

    // Filtrar investimentos
    const filteredInvestments = investments
        .filter(inv => {
            const matchesCategory = selectedCategory === "Todos" || inv.category === selectedCategory;
            const matchesSearch = inv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                inv.location.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "interest":
                    return parseFloat(b.annual_interest) - parseFloat(a.annual_interest);
                case "duration":
                    return parseFloat(a.duration_years) - parseFloat(b.duration_years);
                case "progress": {
                    const progressA = (parseFloat(a.funded_amount) / parseFloat(a.target_amount)) * 100;
                    const progressB = (parseFloat(b.funded_amount) / parseFloat(b.target_amount)) * 100;
                    return progressB - progressA;
                }
                default:
                    return 0;
            }
        });

    // Stats calculadas
    const totalInvestments = investments.length;
    const avgInterest = investments.length > 0 
        ? (investments.reduce((sum, inv) => sum + parseFloat(inv.annual_interest), 0) / investments.length).toFixed(2)
        : 0;
    const activeProjects = investments.filter(inv => {
        const progress = (parseFloat(inv.funded_amount) / parseFloat(inv.target_amount)) * 100;
        return progress < 100;
    }).length;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg font-medium">Carregando projetos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
                <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full">
                    <div className="text-red-500 text-5xl mb-4 text-center">⚠️</div>
                    <p className="text-gray-800 text-center text-lg font-medium">Erro ao carregar projetos</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
            {/* Header */}
            <HeaderUserPage user={user} />

            <main className="pt-24 sm:pt-28 pb-12 sm:pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">

                    {/* Hero Section */}
                    <div className="mb-8 sm:mb-12">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-1 h-16 sm:h-20 bg-gradient-to-b from-teal-500 to-emerald-500 rounded-full flex-shrink-0"></div>
                                <div>
                                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                                        Todos os <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">Projetos</span>
                                    </h1>
                                    <p className="text-gray-500 text-base sm:text-lg mt-2">
                                        Explore {investments.length} {investments.length === 1 ? 'oportunidade' : 'oportunidades'} disponíveis
                                    </p>
                                </div>
                            </div>

                            {/* Botão filtros mobile */}
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="sm:hidden flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-all"
                            >
                                <SlidersHorizontal className="w-5 h-5" />
                                Filtros
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
                        <div className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl p-5 sm:p-6 text-white shadow-xl">
                            <div className="flex items-center justify-between mb-3">
                                <Target className="w-8 h-8 sm:w-10 sm:h-10 opacity-80" />
                                <span className="text-xs sm:text-sm font-medium opacity-90">Total</span>
                            </div>
                            <p className="text-3xl sm:text-4xl font-black mb-1">{totalInvestments}</p>
                            <p className="text-xs sm:text-sm opacity-90">Projetos disponíveis</p>
                        </div>

                        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-3">
                                <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-amber-500" />
                                <span className="text-xs sm:text-sm font-medium text-gray-500">Média</span>
                            </div>
                            <p className="text-3xl sm:text-4xl font-black text-gray-900 mb-1">{avgInterest}%</p>
                            <p className="text-xs sm:text-sm text-gray-500">Retorno anual</p>
                        </div>

                        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border border-gray-100">
                            <div className="flex items-center justify-between mb-3">
                                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500" />
                                <span className="text-xs sm:text-sm font-medium text-gray-500">Ativos</span>
                            </div>
                            <p className="text-3xl sm:text-4xl font-black text-gray-900 mb-1">{activeProjects}</p>
                            <p className="text-xs sm:text-sm text-gray-500">Em andamento</p>
                        </div>
                    </div>

                    {/* Filtros e Busca */}
                    <div className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6 mb-8 sm:mb-10 transition-all duration-300 ${showFilters || window.innerWidth >= 640 ? 'block' : 'hidden'}`}>
                        {/* Barra de busca */}
                        <div className="mb-5 sm:mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-3">Buscar Projetos</label>
                            <div className="relative">
                                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="Nome, localização..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 sm:py-4 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-gray-800 font-medium transition text-sm sm:text-base"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                            {/* Ordenação */}
                            <div className="flex-1">
                                <label className="block text-sm font-bold text-gray-700 mb-3">
                                    <SlidersHorizontal className="w-4 h-4 inline mr-2" />
                                    Ordenar por
                                </label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none font-medium bg-white cursor-pointer text-sm sm:text-base"
                                >
                                    <option value="featured">✨ Em destaque</option>
                                    <option value="interest">📈 Taxa maior</option>
                                    <option value="duration">⏱️ Prazo menor</option>
                                    <option value="progress">🎯 Mais financiado</option>
                                </select>
                            </div>
                        </div>

                        {/* Indicador de filtros ativos */}
                        {(searchTerm || selectedCategory !== "Todos") && (
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-sm font-semibold text-gray-600">Filtros ativos:</span>
                                    {searchTerm && (
                                        <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">
                                            Busca: "{searchTerm}"
                                        </span>
                                    )}
                                    {selectedCategory !== "Todos" && (
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                                            {selectedCategory}
                                        </span>
                                    )}
                                    <button
                                        onClick={() => {
                                            setSelectedCategory("Todos");
                                            setSearchTerm("");
                                        }}
                                        className="text-red-600 hover:text-red-700 font-semibold text-xs ml-2 underline"
                                    >
                                        Limpar tudo
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Grid de Cards */}
                    {filteredInvestments.length === 0 ? (
                        <div className="text-center py-16 sm:py-20 px-4">
                            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-4xl">🔍</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Nenhum projeto encontrado</h3>
                            <p className="text-gray-500 mb-6 text-sm sm:text-base">Tente ajustar os filtros ou buscar por outros termos</p>
                            <button
                                onClick={() => {
                                    setSelectedCategory("Todos");
                                    setSearchTerm("");
                                    setSortBy("featured");
                                }}
                                className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all text-sm sm:text-base"
                            >
                                Limpar todos os filtros
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Contador de resultados */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8 px-2">
                                <p className="text-gray-600 font-medium text-sm sm:text-base">
                                    Exibindo <span className="font-black text-teal-600 text-lg sm:text-xl">{filteredInvestments.length}</span> {filteredInvestments.length === 1 ? 'projeto' : 'projetos'}
                                </p>

                                {(searchTerm || selectedCategory !== "Todos") && (
                                    <button
                                        onClick={() => {
                                            setSelectedCategory("Todos");
                                            setSearchTerm("");
                                        }}
                                        className="text-teal-600 font-bold hover:text-teal-700 transition text-sm sm:text-base flex items-center gap-1"
                                    >
                                        Limpar filtros ✕
                                    </button>
                                )}
                            </div>

                            {/* Grid responsivo de cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                                {filteredInvestments.map((investment, idx) => (
                                    <div
                                        key={investment.id}
                                        className="animate-fadeIn"
                                        style={{
                                            animationDelay: `${idx * 50}ms`,
                                            animationFillMode: 'both'
                                        }}
                                    >
                                        <InvestmentCard
                                            investment={investment}
                                            onSelect={() => navigate(`/investment/${investment.id}`, { state: { investment, user } })}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Paginação futura (placeholder) */}
                            {filteredInvestments.length > 12 && (
                                <div className="flex justify-center mt-12 gap-2">
                                    <button className="px-4 py-2 rounded-lg bg-white border-2 border-gray-200 font-semibold text-gray-600 hover:border-teal-500 hover:text-teal-600 transition">
                                        ← Anterior
                                    </button>
                                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold">
                                        1
                                    </button>
                                    <button className="px-4 py-2 rounded-lg bg-white border-2 border-gray-200 font-semibold text-gray-600 hover:border-teal-500 hover:text-teal-600 transition">
                                        2
                                    </button>
                                    <button className="px-4 py-2 rounded-lg bg-white border-2 border-gray-200 font-semibold text-gray-600 hover:border-teal-500 hover:text-teal-600 transition">
                                        Próximo →
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                </div>
            </main>

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.6s ease-out;
                }

                /* Smooth scroll */
                html {
                    scroll-behavior: smooth;
                }
            `}</style>
        </div>
    );
}