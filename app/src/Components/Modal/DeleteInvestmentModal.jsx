import { deleteInvestment } from "../../Services/adminController";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { useState } from "react";

export default function DeleteInvestmentModal({ investment, onClose, onDeleted }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteInvestment(investment.id);
      alert("✅ Investimento removido com sucesso!");
      onDeleted();
      onClose();
    } catch (err) {
      alert("❌ Erro ao remover investimento");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full animate-scaleIn">
        {/* Icon */}
        <div className="pt-8 px-8 flex justify-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-red-600" />
          </div>
        </div>

        {/* Content */}
        <div className="p-8 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-3">
            Confirmar Remoção
          </h2>
          
          <p className="text-gray-600 mb-2">
            Tem certeza que deseja remover o investimento:
          </p>
          
          <p className="text-lg font-bold text-gray-900 mb-4">
            "{investment.name}"?
          </p>

          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-red-700 font-semibold">
              ⚠️ Esta ação é <strong>irreversível</strong> e removerá todos os dados associados.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-gray-50 border-t border-gray-200 px-8 py-6 flex gap-4 rounded-b-3xl">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Removendo...
              </>
            ) : (
              <>
                <Trash2 className="w-5 h-5" />
                Remover
              </>
            )}
          </button>
        </div>
      </div>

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
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}