import { useState } from "react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Lock, User, ArrowRight, Eye, EyeOff } from "lucide-react";
import { login } from "../../Services/api";
import { useNavigate } from "react-router-dom";


export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await login(email, password);

      onLogin(data); // salva user/admin no estado global

      if (data.type === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }


    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">

        {/* Lado Esquerdo - Ilustração */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-6 mr-40 mb-30">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-teal-400/20 to-emerald-400/20 blur-3xl rounded-full"></div>
            <DotLottieReact
              src="https://lottie.host/795152dc-9ac3-4d78-a8e6-b9764d3d63c0/jR96Oz674v.lottie"
              loop
              autoplay
              className="w-96 h-96 relative z-10"
            />
          </div>

          <div className="text-center space-y-3">
            <h2 className="text-4xl font-black text-gray-900">
              Handy's <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-600 to-emerald-600">Pro</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-md">
              Plataforma de investimentos em projetos de remodelação e construção
            </p>
          </div>
        </div>

        {/* Lado Direito - Formulário de Login */}
        <div className="w-full">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 lg:p-10 border border-gray-100">

            {/* Cabeçalho */}
            <div className="mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-teal-500 to-emerald-500 rounded-2xl mb-6 shadow-lg">
                <Lock className="w-8 h-8 text-white" />
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3">
                Bem-vindo de volta!
              </h1>

              <p className="text-gray-600 text-lg">
                Entre na sua conta para continuar investindo
              </p>
            </div>

            {/* Formulário */}
            <div className="space-y-6">

              {/* Campo Utilizador */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Utilizador
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    placeholder="Digite seu nome de utilizador"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:bg-white transition-all duration-300"
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:bg-white transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Lembrar-me / Esqueci senha */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-gray-600 group-hover:text-gray-900 transition-colors">
                    Lembrar-me
                  </span>
                </label>

                <a href="#" className="text-teal-600 hover:text-teal-700 font-semibold transition-colors">
                  Esqueceu a senha?
                </a>
              </div>

              {/* Mensagem de Erro */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3 animate-shake">
                  <div className="text-red-500 text-xl">⚠️</div>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Botão Entrar */}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="group w-full bg-linear-to-r from-teal-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar na Conta
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {/* Link Registro */}
              <div className="text-center pt-4 border-t border-gray-200">
                <p className="text-gray-600">
                  Ainda não tem conta?{" "}
                  <button
                    onClick={() => navigate("/register")}
                    className="text-teal-600 hover:text-teal-700 font-bold transition-colors">
                    Criar conta grátis
                  </button>
                </p>
              </div>
            </div>

            {/* Footer do card */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-center text-xs text-gray-500">
                Ao continuar, você concorda com nossos{" "}
                <a href="#" className="text-teal-600 hover:underline">Termos de Uso</a>
                {" "}e{" "}
                <a href="#" className="text-teal-600 hover:underline">Política de Privacidade</a>
              </p>
            </div>

          </div>

          {/* Badges de Segurança */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="font-medium">100% Seguro</span>
            </div>

            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Lock className="w-4 h-4 text-blue-600" />
              </div>
              <span className="font-medium">Dados Protegidos</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}