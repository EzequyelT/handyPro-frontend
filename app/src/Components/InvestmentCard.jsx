import { useEffect, useState } from "react";

export default function InvestmentCard({ investment, onSelect }) {
  const [progressWidth, setProgressWidth] = useState(0);

  // CONVERTE STRING PARA NUMBER antes de calcular
  const fundedAmount = parseFloat(investment.funded_amount) || 0;
  const targetAmount = parseFloat(investment.target_amount) || 1;
  console.log("investment.image:", investment.image);


  const progress = Math.min(
    Math.round((fundedAmount / targetAmount) * 100),
    100
  );

  // DEBUG
  console.log('Card:', investment.name);
  console.log('funded:', fundedAmount, 'target:', targetAmount, 'progress:', progress, 'width:', progressWidth);

  useEffect(() => {
    console.log('Setting width to:', progress);
    const timer = setTimeout(() => {
      setProgressWidth(progress);
    }, 100);

    return () => clearTimeout(timer);
  }, [progress]);

  const today = new Date();
  const endDate = new Date(investment.end_date);

  const diffTime = endDate - today;
  const daysLeft = Math.max(Math.ceil(diffTime / (1000 * 60 * 60 * 24)), 0);

  return (
    <div
      onClick={() => onSelect(investment)}
      className="cursor-pointer bg-linear-to-br from-gray-50 to-white rounded-4xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-gray-100"
    >
      {/* Topo: título e localização */}
      <div className="p-6 flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold text-gray-800 leading-tight mb-1">{investment.name}</h2>

        <p className="text-gray-500 text-xs flex items-center gap-2">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5 14.5 7.62 14.5 9 13.38 11.5 12 11.5z" />
          </svg>
          {investment.location}
        </p>

        <p className="text-gray-700 text-sm leading-relaxed">{investment.short_description}</p>

        {/* Barra de progresso com valores */}
        <div className="mt-4">
          {/* Porcentagem (esquerda) e Meta (direita) */}
          <div className="flex justify-between items-end mb-2">
            <span className="text-2xl font-black text-teal-600">{progress}%</span>
            <span className="text-lg font-bold text-gray-800">
              €{targetAmount.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {/* Barra */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressWidth}%` }}
            />
          </div>

          {/* Dias restantes */}
          <p className="text-xs text-gray-600 mt-2 text-center">
            {daysLeft > 0
              ? `${daysLeft} dias para investir`
              : "Campanha encerrada"}
          </p>
        </div>

        {/* Grid 2x2 de informações - estilo minimalista */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 mt-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">pagamentos</p>
            <p className="font-bold text-teal-600 text-base">{investment.payment_frequency}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">prazo</p>
            <p className="font-bold text-teal-600 text-base">{investment.duration_years} anos</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">juro anual</p>
            <p className="font-bold text-teal-600 text-base">{investment.annual_interest}%</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">rating risco</p>
            <p className="font-bold text-teal-600 text-base">{investment.risk_rating}</p>
          </div>
        </div>
      </div>

      {/* Banner inferior com imagem e categoria */}
      {investment.image && (
        <div className="relative h-44 group">
          <img
            src={`http://localhost/api/${investment.image}`} 
            alt={investment.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent"></div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-full bg-teal-500 flex items-center justify-center text-white text-base shadow-lg">
              {investment.categoryIcon}
            </div>
            <span className="text-white font-semibold text-base drop-shadow-lg">{investment.category}</span>
          </div>
        </div>
      )}
    </div>
  );
}