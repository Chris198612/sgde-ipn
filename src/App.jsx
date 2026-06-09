import { useState, useEffect } from "react";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/Dashboard/Dashboard";
import Expedientes from "./pages/Expedientes/Expedientes";
import Metadatos from "./pages/Metadatos/Metadatos";
import Consulta from "./pages/Consulta/Consulta";
import Administracion from "./pages/Administracion/Administracion";

import CGCA from "./pages/ICA/CGCA";
import CADIDO from "./pages/ICA/CADIDO";

import Transferencias from "./pages/Transferencias/Transferencias";
import Preservacion from "./pages/Preservacion/Preservacion";
import CicloDocumental from "./pages/CicloDocumental/CicloDocumental";
import Configuracion from "./pages/Configuracion/Configuracion";

import Layout from "./pages/layout/layout";

function App() {
  const [autenticado, setAutenticado] = useState(false);
  const [vistaActual, setVistaActual] = useState("dashboard");

useEffect(() => {
  const cambiarVista = (e) => {
    setVistaActual(e.detail);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  window.addEventListener("cambiarVista", cambiarVista);

  return () => {
    window.removeEventListener("cambiarVista", cambiarVista);
  };
}, []);

  if (!autenticado) {
    return <Login setAutenticado={setAutenticado} />;
  }

  const renderVista = () => {
    switch (vistaActual) {
      case "dashboard":
        return <Dashboard />;

      case "expedientes":
        return <Expedientes />;

      case "metadatos":
        return <Metadatos />;

      case "consulta":
        return <Consulta />;

      case "cgca":
        return <CGCA />;

      case "cadido":
        return <CADIDO />;

      case "transferencias":
        return <Transferencias />;

      case "preservacion":
        return <Preservacion />;

      case "ciclo":
        return <CicloDocumental />;

      case "administracion":
        return <Administracion />;

      case "configuracion":
        return <Configuracion />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex bg-black min-h-screen">
      <Layout setVistaActual={setVistaActual} />

      <main className="flex-1 overflow-auto">
        {renderVista()}
      </main>
    </div>
  );
}

export default App;