import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getInvestmentById, invest, getUserData } from "../Services/api";
import { ArrowLeft, MapPin, Calendar, TrendingUp, Shield, Clock } from "lucide-react";
import InvestmentSimulation from "../Components/InvestmentSimulation";

export default function InvestmentDetailsPage({ user }) {
  const { id } = useParams();
  const [investment, setInvestment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);

  // Carregar investimento
  useEffect(() => {
    async function load() {
      try {
        const data = await getInvestmentById(id);
        setInvestment(data);
      } catch (err) {
        alert(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  // Carregar saldo do usuário
  useEffect(() => {
    if (!user) return;
    async function fetchData() {
      try {
        const data = await getUserData(user.id);
        setBalance(Number(data.balance) || 0);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, [user]);

  const handleInvest = async (amount) => {
    if (amount > balance) {
      alert("Saldo insuficiente");
      return;
    }

    try {
      await invest(user.id, investment.id, amount);
      alert("Investimento realizado com sucesso!");
      // Atualizar saldo
      const data = await getUserData(user.id);
      setBalance(Number(data.balance) || 0);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!investment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100">
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md">
          <div className="text-red-500 text-5xl mb-4 text-center">⚠️</div>
          <p className="text-gray-800 text-center text-lg font-medium">Investimento não encontrado</p>
        </div>
      </div>
    );
  }

  const fundedAmount = parseFloat(investment.funded_amount) || 0;
  const targetAmount = parseFloat(investment.target_amount) || 1;
  const progress = Math.min(Math.round((fundedAmount / targetAmount) * 100), 100);

  const today = new Date();
  const endDate = new Date(investment.end_date);
  const diffTime = endDate - today;
  const daysLeft = Math.max(Math.ceil(diffTime / (1000 * 60 * 60 * 24)), 0);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-teal-600 font-semibold mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Hero Image */}
            {investment.image && (
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={`http://localhost/api/${investment.image.replace(/^\/?images\//, 'images/')}`}
                  alt={investment.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-4 py-2 bg-teal-500 text-white rounded-full text-sm font-semibold mb-3">
                    {investment.category || 'Investimento'}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{investment.name}</h1>
                  <div className="flex items-center gap-2 text-white/90">
                    <MapPin className="w-4 h-4" />
                    <span className="font-medium">{investment.location}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-teal-500" />
                  <span className="text-xs text-gray-500 uppercase font-semibold">Juro Anual</span>
                </div>
                <p className="text-2xl font-black text-gray-900">{investment.annual_interest}%</p>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-teal-500" />
                  <span className="text-xs text-gray-500 uppercase font-semibold">Prazo</span>
                </div>
                <p className="text-2xl font-black text-gray-900">{investment.duration_years} anos</p>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-teal-500" />
                  <span className="text-xs text-gray-500 uppercase font-semibold">Rating</span>
                </div>
                <p className="text-2xl font-black text-gray-900">{investment.risk_rating}</p>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-teal-500" />
                  <span className="text-xs text-gray-500 uppercase font-semibold">Restam</span>
                </div>
                <p className="text-2xl font-black text-gray-900">{daysLeft}d</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-black text-gray-900">Progresso da Campanha</h3>
                <span className="text-2xl font-black text-teal-600">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-3">
                <div
                  className="bg-linear-to-r from-teal-500 to-emerald-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-700">€{fundedAmount.toLocaleString('pt-PT')}</span>
                <span className="font-bold text-gray-500">de €{targetAmount.toLocaleString('pt-PT')}</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-4">Sobre o Projeto</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{investment.short_description}</p>
              {investment.full_description && (
                <p className="text-gray-600 leading-relaxed">{investment.full_description}</p>
              )}
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Detalhes do Investimento</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2 font-semibold">Frequência de Pagamento</p>
                  <p className="text-lg font-bold text-gray-900">{investment.payment_frequency}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2 font-semibold">Prazo Total</p>
                  <p className="text-lg font-bold text-gray-900">{investment.duration_years} anos</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2 font-semibold">Meses de Carência</p>
                  <p className="text-lg font-bold text-gray-900">{investment.grace_months} meses</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2 font-semibold">Data de Término</p>
                  <p className="text-lg font-bold text-gray-900">{new Date(investment.end_date).toLocaleDateString('pt-PT')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Simulator */}
          <div className="lg:col-span-1">
            <InvestmentSimulation
              investment={investment}
              onConfirm={handleInvest}
              userBalance={balance}
            />
          </div>
        </div>
      </div>
    </div>
  );
}