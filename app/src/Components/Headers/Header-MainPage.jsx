import { useState } from "react";
import { FaUserCircle, FaChevronUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function HeaderMainPage({ user }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = ["Pessoas", "Organizações", "Sobre", "Ajuda"];

  return (
    <header className="w-full bg-white shadow-lg">
      <div className="px-4 md:px-20 py-5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-2xl font-extrabold text-gray-700">
            Handy’s Pro Project
          </h1>

          {/* Navegação desktop */}
          <nav className="hidden md:flex gap-10">
            {links.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1 text-lg font-extrabold text-gray-600 hover:text-green-300 hover:underline cursor-pointer"
              >
                {item}
                <FaChevronUp className="text-xs" />
              </span>
            ))}
          </nav>

          {/* Ações desktop */}
          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-lg font-extrabold text-gray-600 hover:text-green-300 hover:underline"
                >
                  Iniciar Sessão
                </button>

                <button
                  onClick={() => navigate("/register")}
                  className="px-6 py-3 text-lg bg-yellow-400 rounded-full font-bold hover:bg-orange-300 shadow-md"
                >
                  Criar Conta
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <FaUserCircle className="text-3xl text-gray-700" />
                <span className="text-lg font-semibold text-gray-700">
                  {user.name}
                </span>
              </div>
            )}
          </div>

          {/* Botão hambúrguer */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            <svg
              className="w-8 h-8 text-gray-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-md p-4 animate-slide-down">
            <nav className="flex flex-col gap-4">
              {links.map((item) => (
                <span
                  key={item}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-bold text-gray-600 hover:text-green-300 cursor-pointer"
                >
                  {item}
                </span>
              ))}

              <hr />

              {!user ? (
                <>
                  <button
                    onClick={() => {
                      navigate("/login");
                      setMenuOpen(false);
                    }}
                    className="text-left font-bold text-gray-600"
                  >
                    Iniciar Sessão
                  </button>

                  <button
                    onClick={() => {
                      navigate("/register");
                      setMenuOpen(false);
                    }}
                    className="font-bold bg-yellow-400 py-2 rounded-lg hover:bg-orange-300"
                  >
                    Criar Conta
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <FaUserCircle className="text-2xl text-gray-700" />
                  <span className="font-semibold">{user.name}</span>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
