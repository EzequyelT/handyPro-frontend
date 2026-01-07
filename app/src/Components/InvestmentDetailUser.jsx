import { ArrowLeft, TrendingUp, DollarSign, Calendar, AlertTriangle, CheckCircle, Trash2 } from "lucide-react";
import { cancelInvestment } from "../Services/api";
import { useState } from "react";

export default function InvestmentDetail({ userId, investment, onBack, onRemoved }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const investedAmount = Number(investment.amount) || 0;
  const expectedReturn = Number(investment.expected_return) || 0;
  const totalReturn = investedAmount + expectedReturn;
  const returnPercentage = investedAmount > 0 ? ((expectedReturn / investedAmount) * 100).toFixed(2) : 0;

  async function handleRemove() {
    setLoading(true);
    try {
      const data = await cancelInvestment(userId, investment.investment_id);
      
      alert(`✅ Investimento removido com sucesso!\n💰 Novo saldo: €${(data.balance ?? 0).toFixed(2)}`);
      
      setShowConfirmModal(false);
      if (onRemoved) await onRemoved();
      onBack();
    } catch (err) {
      console.error(err);
      alert("❌ Erro ao remover investimento");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header com botão voltar */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-teal-600 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Voltar
        </button>
      </div>

      {/* Card Principal do Investimento */}
      <div className="bg-linear-to-br from-teal-50 to-emerald-50 rounded-3xl p-8 border-2 border-teal-200 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="inline-block px-4 py-1.5 bg-teal-500 text-white rounded-full text-sm font-semibold mb-3">
              Investimento Ativo
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-2">{investment.name}</h1>
            <p className="text-gray-600">{investment.description}</p>
          </div>
          
          <div className="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Grid de Informações Principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {/* Valor Investido */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500 font-semibold uppercase">Investido</span>
            </div>
            <p className="text-3xl font-black text-gray-900">€{investedAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
          </div>

          {/* Lucro Esperado */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-500 font-semibold uppercase">Lucro Esperado</span>
            </div>
            <p className="text-3xl font-black text-green-600">+€{expectedReturn.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
            <p className="text-sm text-green-500 font-semibold mt-1">+{returnPercentage}%</p>
          </div>

          {/* Total a Receber */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-teal-500" />
              <span className="text-sm text-gray-500 font-semibold uppercase">Total a Receber</span>
            </div>
            <p className="text-3xl font-black text-teal-600">€{totalReturn.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>

      {/* Gráfico de Projeção */}
      <div className="bg-white rounded-3xl p-8 shadow-lg">
        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-teal-500" />
          Projeção de Retorno
        </h2>
        
        <div className="relative h-64 bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
          {/* Placeholder do Gráfico */}
          <div className="text-center space-y-3">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
              <TrendingUp className="w-10 h-10 text-teal-600" />
            </div>
            <p className="text-gray-500 font-semibold text-lg">Gráfico de Evolução</p>
            <p className="text-gray-400 text-sm max-w-md">
              Visualização do crescimento do seu investimento ao longo do tempo
            </p>
          </div>

          {/* Barra de Progresso Simples */}
          <div className="absolute bottom-8 left-8 right-8">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
              <span>Início</span>
              <span>Projeção Final</span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-linear-to-r from-teal-500 to-emerald-500 h-3 rounded-full"
                style={{ width: '65%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de Comparação em Barras */}
      <div className="bg-white rounded-3xl p-8 shadow-lg">
        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-teal-500" />
          Comparação de Valores
        </h2>
        
        <div className="space-y-6">
          {/* Barra Capital Investido */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Capital Investido</p>
                  <p className="text-xs text-gray-400">Valor inicial aplicado</p>
                </div>
              </div>
              <span className="text-xl font-black text-blue-600">€{investedAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-8 overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-linear-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-end pr-3 transition-all duration-1000 ease-out"
                style={{ width: '100%' }}
              >
                <span className="text-white font-bold text-sm">100%</span>
              </div>
            </div>
          </div>

          {/* Barra Lucro Esperado */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Lucro Esperado</p>
                  <p className="text-xs text-gray-400">Retorno estimado</p>
                </div>
              </div>
              <span className="text-xl font-black text-green-600">€{expectedReturn.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-8 overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-linear-to-r from-green-400 to-green-600 rounded-full flex items-center justify-end pr-3 transition-all duration-1000 ease-out"
                style={{ width: `${(expectedReturn / investedAmount * 100).toFixed(0)}%` }}
              >
                <span className="text-white font-bold text-sm">{returnPercentage}%</span>
              </div>
            </div>
          </div>

          {/* Barra Total a Receber */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Total a Receber</p>
                  <p className="text-xs text-gray-400">Capital + Lucros</p>
                </div>
              </div>
              <span className="text-xl font-black text-teal-600">€{totalReturn.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-8 overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-linear-to-r from-teal-400 to-emerald-600 rounded-full flex items-center justify-end pr-3 transition-all duration-1000 ease-out"
                style={{ width: `${(totalReturn / investedAmount * 100).toFixed(0)}%` }}
              >
                <span className="text-white font-bold text-sm">{((totalReturn / investedAmount - 1) * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legenda */}
        <div className="mt-8 p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-xl">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-linear-to-r from-blue-400 to-blue-600 rounded"></div>
              <span className="text-sm font-semibold text-gray-600">Capital Base</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-linear-to-r from-green-400 to-green-600 rounded"></div>
              <span className="text-sm font-semibold text-gray-600">Rendimento</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-linear-to-r from-teal-400 to-emerald-600 rounded"></div>
              <span className="text-sm font-semibold text-gray-600">Total Final</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detalhes Adicionais */}
      <div className="bg-white rounded-3xl p-8 shadow-lg">
        <h2 className="text-2xl font-black text-gray-900 mb-6">Detalhes do Investimento</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold mb-1">Data do Investimento</p>
              <p className="text-lg font-bold text-gray-900">
                {new Date(investment.created_at).toLocaleDateString('pt-PT', { 
                  day: '2-digit', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold mb-1">Status</p>
              <p className="text-lg font-bold text-green-600">Ativo</p>
            </div>
          </div>
        </div>
      </div>

      {/* Botão de Remover */}
      <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Zona de Perigo</h3>
            <p className="text-gray-600 mb-4">
              Ao remover este investimento, o valor investido será devolvido à sua carteira. 
              Esta ação é <strong>irreversível</strong>.
            </p>
            <button
              onClick={() => setShowConfirmModal(true)}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl group"
            >
              <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Remover Investimento
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Confirmação */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scaleIn">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>

            <h3 className="text-2xl font-black text-gray-900 text-center mb-3">
              Confirmar Remoção
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              Tem certeza que deseja remover o investimento <strong>{investment.name}</strong>?
              <br />
              <span className="text-sm">O valor de <strong>€{investedAmount.toFixed(2)}</strong> será devolvido.</span>
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleRemove}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Removendo...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-5 h-5" />
                    Confirmar
                  </>
                )}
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
          from { 
            opacity: 0;
            transform: scale(0.95);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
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