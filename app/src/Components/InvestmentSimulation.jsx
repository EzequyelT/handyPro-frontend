import { useState } from "react";
import { CheckCircle, AlertCircle, DollarSign } from "lucide-react";

export default function InvestmentSimulation({ investment, onConfirm, userBalance }) {
  const [amount, setAmount] = useState(1000);
  const [error, setError] = useState("");

  if (!investment) return <p>Carregando...</p>;

  const profit = amount * (Number(investment.annual_interest) / 100) * Number(investment.duration_years);
  const total = amount + profit;

  const handleAmountChange = (value) => {
    const numValue = Number(value);
    setAmount(numValue);
    
    if (numValue > userBalance) {
      setError("Saldo insuficiente");
    } else if (numValue < 100) {
      setError("Investimento mínimo: €100");
    } else {
      setError("");
    }
  };

  const quickAmounts = [100, 500, 1000, 5000];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-24">
      <h3 className="text-2xl font-black text-gray-900 mb-6">Simular Investimento</h3>

      {/* Quick Amount Buttons */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {quickAmounts.map((value) => (
          <button
            key={value}
            onClick={() => handleAmountChange(value)}
            className={`py-2 px-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
              amount === value
                ? "bg-teal-500 text-white shadow-lg scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            €{value}
          </button>
        ))}
      </div>

      {/* Amount Input */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Valor a Investir
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">€</span>
          <input
            type="number"
            min={100}
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            className="w-full pl-10 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 font-bold text-xl focus:outline-none focus:border-teal-500 transition-colors"
          />
        </div>
        {error && (
          <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Calculation Details */}
      <div className="space-y-3 mb-6 p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">Capital Investido</span>
          <span className="font-bold text-gray-900">€{amount.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">Juros ({investment.annual_interest}% × {investment.duration_years} anos)</span>
          <span className="font-bold text-teal-600">+€{profit.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="border-t border-gray-300 pt-3 flex justify-between items-center">
          <span className="font-bold text-gray-900">Total a Receber</span>
          <span className="font-black text-2xl text-teal-600">€{total.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* User Balance */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-gray-700">Seu Saldo</span>
        </div>
        <span className="font-bold text-blue-600">€{userBalance.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</span>
      </div>

      {/* Confirm Button */}
      <button
        onClick={() => onConfirm(amount)}
        disabled={!!error || amount < 100}
        className="w-full bg-linear-to-r from-teal-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
      >
        <CheckCircle className="w-5 h-5" />
        Confirmar Investimento
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Ao investir, você concorda com os termos e condições
      </p>
    </div>
  );
}