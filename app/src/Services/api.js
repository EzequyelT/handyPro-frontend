const API_URL = "http://localhost/api";

export async function login(email, password) {
  const res = await fetch(`${API_URL}/login.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro no login");
  return data;
}

export async function register(name, email, password) {
  const res = await fetch(`${API_URL}/register.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro ao criar conta");
  return data;
}

export async function getInvestments() {
  const res = await fetch(`${API_URL}/investments.php`);
  const data = await res.json();
  return data;
}

export async function getUserData(userId) {
  const res = await fetch(`${API_URL}/getUserData.php?userId=${userId}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro ao buscar dados do usuário");
  return data;
  
}

export async function recharge(userId, amount) {
  const res = await fetch(`${API_URL}/recharge.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, amount })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro ao recarregar saldo");
  return data;
}

export async function getInvestmentById(id) {
  try {
    const res = await fetch(`http://localhost/api/investmentById.php?id=${id}`);
    if (!res.ok) throw new Error(`Erro ${res.status}`);
    return res.json();
  } catch (err) {
    console.error("API getInvestmentById falhou:", err);
    throw err;
  }
}

export async function registerInvestment(userId, investmentId, amount) {
  const res = await fetch(`${API_URL}/registerInvestment.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, investmentId, amount })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro ao registrar investimento");
  return data;
}

export async function invest(userId, investmentId, amount, expectedReturn) {
  const res = await fetch("http://localhost/api/invest.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      investmentId,
      amount,
      expectedReturn
    })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function cancelInvestment(userId, investmentId) {
  const res = await fetch(`${API_URL}/cancelInvestment.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, investmentId })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erro ao cancelar investimento");
  return data;
}
