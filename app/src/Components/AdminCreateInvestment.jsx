import { useState } from "react";
import { createInvestment } from "../Services/adminInvestments";
import AdminUploadImage from "../Components/AdminUploadImage";
import { useNavigate } from "react-router-dom";

export default function AdminCreateInvestment() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        location: "",
        payment_frequency: "",
        duration_years: "",
        grace_months: "",
        annual_interest: "",
        risk_rating: "",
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
            navigate("/admin");
        } catch (err) {
            alert("Erro ao criar investimento");
            console.error(err);
        }
    };


    return (
        <div>
            <button onClick={() => navigate("/admin")}>
                Voltar
            </button>
            <h1>Criar Investimento</h1>

            <input name="name" placeholder="Nome" onChange={handleChange} />
            <input name="location" placeholder="Localização" onChange={handleChange} />
            <input name="payment_frequency" placeholder="Frequência" onChange={handleChange} />
            <input name="duration_years" placeholder="Duração (anos)" onChange={handleChange} />
            <input name="grace_months" placeholder="Carência (meses)" onChange={handleChange} />
            <input name="annual_interest" placeholder="Juros anual %" onChange={handleChange} />
            <input name="risk_rating" placeholder="Risco" onChange={handleChange} />
            <input
                type="number"
                name="target_amount"
                placeholder="Meta €"
                onChange={handleChange}
            />

            <input
                type="date"
                name="end_date"
                required
                onChange={handleChange}
            />


            <textarea name="short_description" placeholder="Descrição curta" onChange={handleChange} />
            <textarea name="full_description" placeholder="Descrição completa" onChange={handleChange} />

            <h3>Imagem do investimento</h3>
            <AdminUploadImage onUploaded={(img) => setForm({ ...form, image: img })} />

            {form.image && (
                <div>
                    <p>Preview:</p>
                    <img src={`http://localhost/api/images/${form.image}`} width="200" />
                </div>
            )}


            <button onClick={handleSubmit}>Criar</button>
        </div>
    );
}
