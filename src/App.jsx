import Orders from "./pages/Orders";
import Sales from "./pages/Sales";
import Billing from "./pages/Billing";
import Menu from "./pages/Menu";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">

        <Navbar />
{activePage === "Dashboard" ? (
  <Dashboard />
) : activePage === "Menu" ? (
  <Menu />
) : activePage === "Orders" ? (
  <Orders />
) : activePage === "Billing" ? (
  <Billing />
) : activePage === "Sales" ? (
  <Sales />
) : (
  <div className="page-content">
    <h1>{activePage}</h1>
    <p>This feature is coming soon.</p>
  </div>
)}

      </main>

    </div>
  );
}

export default App;
