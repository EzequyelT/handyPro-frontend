import { useState, useEffect } from "react";
import { useInvestments } from "../hooks/useInvestments";
import InvestmentCard from "../Components/InvestmentCard";
import InvestmentSimulation from "../Components/InvestmentSimulation";
import HeaderMainPage from "../Components/Headers/Header-MainPage";
import CreateInvestment from "../Components/CreateInvestment";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { ChevronLeft, ChevronRight, Paintbrush, Sparkles, Hammer } from "lucide-react";
import PageFooter from "../Components/Footer";
import { useNavigate } from "react-router-dom";


function RotatingText({ items, interval = 10000 }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setCurrentIndex(prev => (prev === items.length - 1 ? 0 : prev + 1));
                setFade(true);
            }, 600);
        }, interval);

        return () => clearInterval(timer);
    }, [items, interval]);

    return (
        <div
            className={`text-xl md:text-2xl font-medium text-gray-600 transition-opacity duration-700 ${fade ? "opacity-100" : "opacity-0"
                }`}
        >
            {items[currentIndex]}
        </div>
    );
}

function InvestmentCarousel({ investments = [], onSelect }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsPerView = 3;
    const totalSlides = Math.max(1, Math.ceil(investments.length / itemsPerView));


    // Auto-play a cada 10 segundos
    useEffect(() => {
        if (investments.length === 0) return;

        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % totalSlides);
        }, 10000);

        return () => clearInterval(timer);
    }, [totalSlides, investments.length]);

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const goToPrevious = () => {
        setCurrentIndex(prev => (prev - 1 + totalSlides) % totalSlides);
    };

    const goToNext = () => {
        setCurrentIndex(prev => (prev + 1) % totalSlides);
    };

    const getVisibleInvestments = () => {
        if (!investments || investments.length === 0) return [];
        const start = currentIndex * itemsPerView;
        return investments.slice(start, start + itemsPerView);
    };

    if (!investments || investments.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-gray-500 text-lg">Nenhum projeto disponível no momento.</p>
            </div>
        );
    }

    return (
        <div className="relative w-full">
            {/* Cards Container */}
            <div className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 transition-all duration-700 ease-in-out">
                    {getVisibleInvestments().map((inv, idx) => (
                        <div
                            key={inv.id}
                            className="animate-fadeIn"
                            style={{
                                animationDelay: `${idx * 100}ms`
                            }}
                        >
                            <InvestmentCard
                                investment={inv}
                                onSelect={onSelect}
                                variant="light"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls Container */}
            <div className="flex items-center justify-center gap-6 mt-12">
                {/* Previous Button */}
                <button
                    onClick={goToPrevious}
                    className="group p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-200"
                    aria-label="Anterior"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-teal-600 transition-colors" />
                </button>

                {/* Dots Indicators */}
                <div className="flex items-center gap-3">
                    {Array.from({ length: totalSlides }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`transition-all duration-300 rounded-full ${index === currentIndex
                                    ? "w-12 h-3 bg-gradient-to-r from-teal-500 to-emerald-500"
                                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                                }`}
                            aria-label={`Ir para slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Next Button */}
                <button
                    onClick={goToNext}
                    className="group p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-200"
                    aria-label="Próximo"
                >
                    <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-teal-600 transition-colors" />
                </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 max-w-md mx-auto">
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 rounded-full"
                        style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

export default function MainPage() {
    const navigate = useNavigate();
    const items = [
        "Acabamentos perfeitos para cada canto da sua casa.",
        "Remodelações que valorizam cada ambiente.",
        "Nosso trabalho fala por si.",
        "Qualidade, pontualidade e confiança em cada projeto.",
        "Do conceito à execução, cuidamos de tudo.",
        "Detalhes que fazem toda a diferença.",
        "Seu espaço merece brilhar!"
    ];

    const { investments, loading, error } = useInvestments();
    const [selectedInvestment, setSelectedInvestment] = useState(null);
    const [creating, setCreating] = useState(false);

    if (loading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg font-medium">Carregando...</p>
                </div>
            </div>
        );

    if (error)
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md">
                    <div className="text-red-500 text-5xl mb-4 text-center">⚠️</div>
                    <p className="text-gray-800 text-center text-lg font-medium">Erro ao carregar dados</p>
                </div>
            </div>
        );

    if (creating) return <CreateInvestment onBack={() => setCreating(false)} />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
            {/* Header fixo */}
            <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
                <HeaderMainPage />
            </header>

            {/* Espaço para o header fixo */}
            <main className="pt-24 pb-20">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 py-16">
                    {/* Hero: título + frases e Lottie */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
                        {/* Lado esquerdo */}
                        <div className="flex-1 space-y-6">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight">
                                Projetos que <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">inspiram</span> conforto
                            </h1>

                            <RotatingText items={items} interval={6000} />

                            <div className="flex flex-col sm:flex-row gap-4 pt-4 mt-8">
                                <a
                                    href="https://www.instagram.com/handyproreparos/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full px-8 py-4 font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-block text-center"
                                >
                                    Peça Seu Orçamento
                                </a>
                                <button onClick={() => navigate("/login")} className="group flex items-center justify-center gap-2 text-lg font-bold text-gray-700 hover:text-teal-600 transition-colors duration-300">
                                    Ver Nossos Projetos
                                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                </button>
                            </div>
                        </div>

                        {/* Lado direito */}
                        <div className="flex-1 flex justify-center lg:justify-end">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 blur-3xl rounded-full"></div>
                                <DotLottieReact
                                    src="https://lottie.host/2f31dd94-806e-4a3b-8450-483d42ee032f/z7pZCHsb47.lottie"
                                    loop
                                    autoplay
                                    className="w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] relative z-10"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Divisória decorativa superior */}
                <div className="max-w-7xl mx-auto px-6 mt-20 mb-16">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t-2 border-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                        </div>
                        <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 px-8">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                                <div className="w-3 h-3 rounded-full bg-teal-400"></div>
                                <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section - RENOVADA */}
                <section className="bg-white/60 backdrop-blur-sm py-16">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center space-y-8">
                            {/* Título principal */}
                            <div className="space-y-4">
                                <h2 className="text-4xl md:text-5xl font-black text-gray-900">
                                    Obras em <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">andamento</span>
                                </h2>
                                <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                                    Já concluímos <span className="font-bold text-teal-600">429 projetos</span> de acabamento e remodelação
                                    com <span className="font-bold text-teal-600">98% de satisfação</span> dos clientes.
                                    <br />
                                    Peça o seu orçamento sem compromisso.
                                </p>
                            </div>

                            {/* Cards de serviços */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                                {/* Pintura */}
                                <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                                        <Paintbrush className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Pintura</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Interior e exterior com acabamento profissional e tintas de qualidade premium
                                    </p>
                                </div>

                                {/* Emassamento */}
                                <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                                    <div className="bg-gradient-to-br from-teal-50 to-teal-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                                        <Sparkles className="w-8 h-8 text-teal-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Emassamento</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Preparação e nivelamento de superfícies para um acabamento impecável
                                    </p>
                                </div>

                                {/* Acabamentos */}
                                <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                                        <Hammer className="w-8 h-8 text-amber-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Acabamentos</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Rodapés, molduras, gesso e todos os detalhes que valorizam o seu espaço
                                    </p>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="pt-6">
                                <button
                                    onClick={() => navigate("/login")}
                                    className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                                >
                                    Ver Projetos Disponíveis
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Divisória decorativa inferior */}
                <div className="max-w-7xl mx-auto px-6 mt-16 mb-12">
                    <div className="relative flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-teal-300 to-transparent"></div>
                        </div>
                        <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 py-2">
                            <svg className="w-8 h-8 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Investments Section com Carousel */}
                <section className="max-w-6xl mx-auto px-4 py-16">
                    {!selectedInvestment && (
                        <InvestmentCarousel
                            investments={investments}
                            onSelect={setSelectedInvestment}
                        />
                    )}
                </section>
            </main>

            <PageFooter />
        </div>
    );
}