const API = "http://localhost/api";

export const getInvestments = () =>
  fetch(`${API}/investments.php`).then(r => r.json());

export const getInvestmentById = (id) =>
  fetch(`${API}/investmentById.php?id=${id}`).then(r => r.json());

export const createInvestment = (data) =>
  fetch(`${API}/admin_create_investment.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(r => r.json());

export const updateInvestment = async (data) => {
  try {
    const res = await fetch(`${API}/admin_update_investment.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const text = await res.text(); // lê como texto
    let json;
    try {
      json = JSON.parse(text); // tenta parse
    } catch {
      throw new Error("Resposta inválida do servidor: " + text);
    }

    if (!res.ok) {
      throw new Error(json?.error || "Erro desconhecido");
    }

    return json;
  } catch (err) {
    console.error("updateInvestment error:", err);
    throw err;
  }
};


export async function deleteInvestment(id) {
  const res = await fetch(`${API}/admin_delete_investment.php`, {
    method: "POST",  // pode ser POST
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ investmentId: id })
  });
  return res.json();
}

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API}/upload_image.php`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.image;
}
