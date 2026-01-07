    import { useState } from "react";
    import { createInvestment } from "../Services/adminController";
    import AdminUploadImage from "../Components/AdminUploadImage";
    import { useNavigate } from "react-router-dom";
    import { ArrowLeft, Save, Upload, Eye } from "lucide-react";

    export default function AdminCreateInvestment() {
        const navigate = useNavigate();

        const [form, setForm] = useState({
            name: "",
            location: "",
            payment_frequency: "Mensal",
            duration_years: "",
            grace_months: "",
            annual_interest: "",
            risk_rating: "B",
            short_description: "",
            full_description: "",
            image: "",
            target_amount: "",
            end_date: ""
        });

        const handleChange = e => {
            setForm({ ...form, [e.target.name]: e.target.value });
        };

        const handleSubmit = async () => {
            try {
                await createInvestment(form);
                alert("✅ Investimento criado com sucesso!");
                navigate("/admin");
            } catch (err) {
                alert("❌ Erro ao criar investimento");
                console.error(err);
            }
        };

        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8 px-4">
                <div className="max-w-5xl mx-auto">
                    
                    {/* Header */}
                    <div className="mb-8">
                        <button
                            onClick={() => navigate("/admin")}
                            className="flex items-center gap-2 text-gray-600 hover:text-teal-600 font-semibold mb-4 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Voltar ao Painel
                        </button>
                        
                        <h1 className="text-4xl font-black text-gray-900 mb-2">
                            Criar Novo <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">Investimento</span>
                        </h1>
                        <p className="text-gray-600">Preencha os dados do projeto</p>
                    </div>

                    {/* Form */}
                    <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">
                        
                        {/* Informações Básicas */}
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                                    <span className="text-teal-600 font-bold">1</span>
                                </div>
                                Informações Básicas
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Nome do Projeto *
                                    </label>
                                    <input
                                        name="name"
                                        placeholder="Ex: Remodelação Eco-Sustentável"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Localização *
                                    </label>
                                    <input
                                        name="location"
                                        placeholder="Ex: Lisboa, Portugal"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Detalhes Financeiros */}
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600 font-bold">2</span>
                                </div>
                                Detalhes Financeiros
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Meta de Financiamento (€) *
                                    </label>
                                    <input
                                        type="number"
                                        name="target_amount"
                                        placeholder="Ex: 500000"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Taxa Anual de Juros (%) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        name="annual_interest"
                                        placeholder="Ex: 6.5"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Frequência de Pagamento *
                                    </label>
                                    <select
                                        name="payment_frequency"
                                        value={form.payment_frequency}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors bg-white"
                                        required
                                    >
                                        <option value="Mensal">Mensal</option>
                                        <option value="Trimestral">Trimestral</option>
                                        <option value="Semestral">Semestral</option>
                                        <option value="Anual">Anual</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Rating de Risco *
                                    </label>
                                    <select
                                        name="risk_rating"
                                        value={form.risk_rating}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors bg-white"
                                        required
                                    >
                                        <option value="A">A - Baixo Risco</option>
                                        <option value="B">B - Risco Médio</option>
                                        <option value="C">C - Alto Risco</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Duração (anos) *
                                    </label>
                                    <input
                                        type="number"
                                        name="duration_years"
                                        placeholder="Ex: 3"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Carência (meses)
                                    </label>
                                    <input
                                        type="number"
                                        name="grace_months"
                                        placeholder="Ex: 6"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Data de Término *
                                    </label>
                                    <input
                                        type="date"
                                        name="end_date"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Descrições */}
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <span className="text-purple-600 font-bold">3</span>
                                </div>
                                Descrições
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Descrição Curta *
                                    </label>
                                    <textarea
                                        name="short_description"
                                        placeholder="Resumo do projeto em 1-2 linhas..."
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors resize-none"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Descrição Completa *
                                    </label>
                                    <textarea
                                        name="full_description"
                                        placeholder="Descrição detalhada do projeto, objetivos, impacto..."
                                        onChange={handleChange}
                                        rows="6"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors resize-none"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Imagem */}
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                    <span className="text-green-600 font-bold">4</span>
                                </div>
                                Imagem do Projeto
                            </h2>

                            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-dashed border-gray-300">
                                <div className="flex items-center gap-4 mb-4">
                                    <Upload className="w-8 h-8 text-gray-400" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900 mb-1">Upload de Imagem</p>
                                        <p className="text-sm text-gray-600">Formatos aceitos: JPG, PNG (máx. 5MB)</p>
                                    </div>
                                </div>
                                
                                <AdminUploadImage onUploaded={(img) => setForm({ ...form, image: img })} />

                                {form.image && (
                                    <div className="mt-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Eye className="w-5 h-5 text-teal-600" />
                                            <p className="font-bold text-gray-900">Preview:</p>
                                        </div>
                                        <img
                                            src={`http://localhost/api/${form.image.startsWith("images/") ? form.image : `images/${form.image}`}`}
                                            alt="preview"
                                            className="w-full max-w-md rounded-xl shadow-lg border-2 border-gray-200"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-6 border-t border-gray-200">
                            <button
                                onClick={() => navigate("/admin")}
                                className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Save className="w-5 h-5" />
                                Criar Investimento
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }