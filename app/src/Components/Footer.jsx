import { Instagram, Facebook, Mail, Phone, MapPin, Clock, Award, ShieldCheck } from "lucide-react";

export default function PageFooter() {
    return (
        <footer className="bg-linear-to-br from-gray-800 via-gray-900 to-gray-950 text-gray-300 mt-20">
            {/* Seção principal */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Coluna 1: Sobre */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-linear-to-br from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center">
                                <Award className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-black text-white">Handy's Pro</h3>
                        </div>
                        <p className="text-sm leading-relaxed text-gray-400">
                            Especialistas em remodelações e acabamentos de qualidade. 
                            Transformamos espaços com profissionalismo e dedicação há mais de 10 anos.
                        </p>
                        <div className="flex items-center gap-2 text-teal-400 text-sm">
                            <ShieldCheck className="w-4 h-4" />
                            <span className="font-semibold">Certificado & Licenciado</span>
                        </div>
                    </div>

                    {/* Coluna 2: Links Rápidos */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-lg mb-6">Links Rápidos</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#projetos" className="text-sm hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full group-hover:scale-150 transition-transform"></span>
                                    Nossos Projetos
                                </a>
                            </li>
                            <li>
                                <a href="#servicos" className="text-sm hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full group-hover:scale-150 transition-transform"></span>
                                    Serviços
                                </a>
                            </li>
                            <li>
                                <a href="#investir" className="text-sm hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full group-hover:scale-150 transition-transform"></span>
                                    Como Investir
                                </a>
                            </li>
                            <li>
                                <a href="#contato" className="text-sm hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full group-hover:scale-150 transition-transform"></span>
                                    Contacto
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3: Contacto */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-lg mb-6">Contacto</h4>
                        <div className="space-y-4">
                            <a href="mailto:geral@handyspro.pt" className="flex items-start gap-3 text-sm hover:text-teal-400 transition-colors duration-300 group">
                                <Mail className="w-5 h-5 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                                <span>geral@handyspro.pt</span>
                            </a>
                            <a href="tel:+351912345678" className="flex items-start gap-3 text-sm hover:text-teal-400 transition-colors duration-300 group">
                                <Phone className="w-5 h-5 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                                <span>+351 912 345 678</span>
                            </a>
                            <div className="flex items-start gap-3 text-sm text-gray-400">
                                <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                                <span>Vila Nova de Famalicão, Braga<br />Portugal</span>
                            </div>
                            <div className="flex items-start gap-3 text-sm text-gray-400">
                                <Clock className="w-5 h-5 mt-0.5 shrink-0" />
                                <span>Seg-Sex: 9h-18h<br />Sáb: 9h-13h</span>
                            </div>
                        </div>
                    </div>

                    {/* Coluna 4: Redes Sociais */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold text-lg mb-6">Siga-nos</h4>
                        <p className="text-sm text-gray-400 mb-6">
                            Acompanhe nossos projetos e novidades nas redes sociais
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/handyproreparos/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-linear-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </a>
                            <a
                                href="https://www.facebook.com/profile.php?id=61581542277708"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </a>
                        </div>
                        
                        {/* Newsletter */}
                        <div className="mt-8 pt-6 border-t border-gray-700">
                            <p className="text-sm text-gray-400 mb-3">Newsletter</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Seu email"
                                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors"
                                />
                                <button className="px-4 py-2 bg-linear-to-r from-teal-500 to-emerald-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                                    →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Barra de estatísticas */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-3xl font-black text-teal-400 mb-1">429+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Projetos</div>
                        </div>
                        <div>
                            <div className="text-3xl font-black text-teal-400 mb-1">6.43%</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Rentabilidade</div>
                        </div>
                        <div>
                            <div className="text-3xl font-black text-teal-400 mb-1">1200+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Investidores</div>
                        </div>
                        <div>
                            <div className="text-3xl font-black text-teal-400 mb-1">10+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Anos</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                        <p>© 2025 Handy's Pro. Todos os direitos reservados.</p>
                        <div className="flex gap-6">
                            <a href="#privacidade" className="hover:text-teal-400 transition-colors">
                                Política de Privacidade
                            </a>
                            <a href="#termos" className="hover:text-teal-400 transition-colors">
                                Termos de Uso
                            </a>
                            <a href="#cookies" className="hover:text-teal-400 transition-colors">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}