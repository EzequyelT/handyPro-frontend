import { useState } from "react";
import { register } from "../../Services/api";
import { ArrowLeft, User, Mail, Lock, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function CreateAccount({ onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, email, password);
      setSuccess(true);
      setTimeout(() => {
          navigate("/login");
      }, 1000);
    } catch (err) {
      setError(err.message || "Erro ao criar conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center px-4 py-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 animate-bounce">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Conta Criada!</h2>
          <p className="text-gray-600 text-sm sm:text-base">Redirecionando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center px-4 py-6 sm:py-8">
      <div className="w-full max-w-md">
        {/* Botão Voltar */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="group flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors duration-300 mb-4 sm:mb-6 px-2"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium text-sm sm:text-base">Voltar</span>
        </button>

        {/* Card Principal */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <User className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-2">
              Criar Conta
            </h1>
            <p className="text-gray-600 text-sm sm:text-base px-2">
              Junte-se a nós e comece seus projetos
            </p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Campo Nome */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2 px-1">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors duration-300 text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Campo Email */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2 px-1">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors duration-300 text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Campo Senha */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2 px-1">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors duration-300 text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Mensagem de Erro */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
                <span className="text-red-500 text-lg sm:text-xl flex-shrink-0">⚠️</span>
                <p className="text-red-700 text-xs sm:text-sm font-medium flex-1">{error}</p>
              </div>
            )}

            {/* Botão Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold py-3 sm:py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Criando conta...</span>
                </div>
              ) : (
                "Criar Conta"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-5 sm:mt-6 text-center">
            <p className="text-gray-600 text-xs sm:text-sm">
              Já tem uma conta?{" "}
              <button
                type="button"
                onClick={onBack}
                className="text-teal-600 font-bold hover:text-teal-700 transition-colors duration-300"
              >
                Faça login
              </button>
            </p>
          </div>
        </div>

        {/* Info adicional */}
        <p className="text-center text-gray-500 text-xs sm:text-sm mt-4 sm:mt-6 px-4">
          Ao criar uma conta, você concorda com nossos{" "}
          <span className="text-teal-600 font-medium cursor-pointer hover:underline">
            Termos de Serviço
          </span>
        </p>
      </div>
    </div>
  );
}