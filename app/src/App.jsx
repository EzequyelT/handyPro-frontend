import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import MainPage from "./Pages/MainPage";
import Login from "./Components/Login/login";
import CreateAccount from "./Components/Login/CreateAccount";
import Dashboard from "./Pages/PageUser";
import AllInvestmentsPageUser from "./Pages/InvestmentsPage";
import InvestmentDetailsPage from "./Pages/InvestmentDetailsPage";
import AdminDashboard from "./Pages/PageAdmin";
import AdminCreateInvestment from "./Components/CreateInvestment";
import MainPageInvestment from "./Components/MainPageInvestment";



function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage user={user} />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/register" element={<CreateAccount onRegister={setUser} />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/InvestmentsAvailable"
          element={user ? <AllInvestmentsPageUser user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/investment/:id"
          element={user ? <InvestmentDetailsPage user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={
            user?.type === "admin"
              ? <AdminDashboard user={user} />
              : <Navigate to="/login" />
          }
        />
        <Route
          path="/admin/create"
          element={user?.type === "admin" ? <AdminCreateInvestment /> : <Navigate to="/login" />}
        />
        <Route path="/MainPageInvestment" element={<MainPageInvestment  />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
