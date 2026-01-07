import { useState } from "react";
import { uploadImage } from "../Services/adminController";
import { Upload, CheckCircle, AlertCircle, Loader } from "lucide-react";

export default function AdminUploadImage({ onUploaded }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validação de tamanho (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Arquivo muito grande. Máximo: 5MB");
      return;
    }

    // Validação de tipo
    if (!file.type.startsWith('image/')) {
      setError("Formato inválido. Use JPG, PNG ou GIF");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const imagePath = await uploadImage(file);
      onUploaded(imagePath);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || "Erro ao enviar imagem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <label className="cursor-pointer">
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
          disabled={loading}
        />
        <div className={`
          flex items-center justify-center gap-3 px-6 py-4 
          border-2 border-dashed rounded-xl transition-all
          ${loading ? 'border-gray-300 bg-gray-50 cursor-not-allowed' : 'border-teal-300 bg-teal-50 hover:bg-teal-100 hover:border-teal-400'}
        `}>
          {loading ? (
            <>
              <Loader className="w-5 h-5 text-teal-600 animate-spin" />
              <span className="font-semibold text-teal-700">Enviando imagem...</span>
            </>
          ) : (
            <>
              <Upload className="w-5 h-5 text-teal-600" />
              <span className="font-semibold text-teal-700">Clique para selecionar imagem</span>
            </>
          )}
        </div>
      </label>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-3 px-4 py-3 bg-green-50 border-2 border-green-200 rounded-xl animate-slideIn">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <p className="text-sm font-semibold text-green-700">Imagem enviada com sucesso!</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border-2 border-red-200 rounded-xl animate-slideIn">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="text-sm font-semibold text-red-700">{error}</p>
        </div>
      )}

      {/* Info */}
      <div className="flex items-start gap-2 text-xs text-gray-500">
        <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5"></div>
        <p>Formatos aceitos: JPG, PNG, GIF</p>
      </div>
      <div className="flex items-start gap-2 text-xs text-gray-500">
        <div className="w-1 h-1 bg-gray-400 rounded-full mt-1.5"></div>
        <p>Tamanho máximo: 5MB</p>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}