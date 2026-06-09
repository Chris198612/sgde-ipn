import {
  FaFolder,
  FaFileAlt,
  FaDatabase,
  FaClock,
  FaShieldAlt,
  FaServer,
  FaPlus,
  FaSearch,
  FaExchangeAlt,
  FaCloudUploadAlt
} from "react-icons/fa";

import logoIPN from "../../assets/ipn-logo-png_seeklogo-73340.png";


function Dashboard() {


  return (
    <div className="w-full min-h-screen bg-black text-white px-10 py-12">

      {/* HERO */}
      <div className="flex flex-col items-center text-center mb-14">

        <div className="flex items-center gap-6 mb-6">

          <img
            src={logoIPN}
            alt="IPN"
            className="w-24 opacity-90 drop-shadow-[0_0_25px_rgba(168,85,247,0.45)]"
          />

          <div>

            <h1 className="text-6xl md:text-7xl font-black leading-none tracking-tight">
              SISTEMA DE GESTIÓN DE
            </h1>

            <h1 className="text-6xl md:text-7xl font-black text-fuchsia-500 tracking-tight">
              DOCUMENTOS ELECTRÓNICOS
            </h1>

          </div>

        </div>

        <div className="h-[2px] w-72 bg-gradient-to-r from-transparent via-fuchsia-600 to-transparent mb-5"></div>

        <p className="text-zinc-400 text-xl tracking-wide">
          Plataforma archivística institucional del Instituto Politécnico Nacional
        </p>

      </div>

      {/* MÉTRICAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

        {/* Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950
        border border-zinc-800 rounded-3xl p-8
        hover:border-fuchsia-700 transition-all duration-300
        shadow-2xl">

          <div className="flex justify-between items-center mb-6">

            <h3 className="text-xl font-semibold text-zinc-200">
              Expedientes activos
            </h3>

            <FaFolder className="text-4xl text-fuchsia-500" />

          </div>

          <p className="text-6xl font-black text-fuchsia-400 mb-2">
            15,248
          </p>

          <span className="text-zinc-500">
            Control documental institucional
          </span>

        </div>

        {/* Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950
        border border-zinc-800 rounded-3xl p-8
        hover:border-fuchsia-700 transition-all duration-300
        shadow-2xl">

          <div className="flex justify-between items-center mb-6">

            <h3 className="text-xl font-semibold text-zinc-200">
              Documentos digitalizados
            </h3>

            <FaFileAlt className="text-4xl text-fuchsia-500" />

          </div>

          <p className="text-6xl font-black text-fuchsia-400 mb-2">
            82%
          </p>

          <span className="text-zinc-500">
            Integración documental electrónica
          </span>

        </div>

        {/* Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950
        border border-zinc-800 rounded-3xl p-8
        hover:border-fuchsia-700 transition-all duration-300
        shadow-2xl">

          <div className="flex justify-between items-center mb-6">

            <h3 className="text-xl font-semibold text-zinc-200">
              Transferencias documentales
            </h3>

            <FaDatabase className="text-4xl text-fuchsia-500" />

          </div>

          <p className="text-6xl font-black text-fuchsia-400 mb-2">
            326
          </p>

          <span className="text-zinc-500">
            Transferencias primarias y secundarias
          </span>

        </div>

      </div>

      {/* PANEL CENTRAL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

        {/* ACTIVIDAD */}
        <div className="bg-zinc-900/90 border border-zinc-800
        rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-fuchsia-600/20 p-4 rounded-2xl">
              <FaClock className="text-fuchsia-400 text-2xl" />
            </div>

            <div>
              <h2 className="text-3xl font-black">
                Actividad reciente
              </h2>

              <p className="text-zinc-500">
                Movimientos archivísticos recientes
              </p>
            </div>

          </div>

          <div className="space-y-4">

            <div className="bg-zinc-800/70 rounded-2xl p-5 border border-zinc-700">
              Se digitalizó el expediente académico A-248.
            </div>

            <div className="bg-zinc-800/70 rounded-2xl p-5 border border-zinc-700">
              Transferencia documental completada exitosamente.
            </div>

            <div className="bg-zinc-800/70 rounded-2xl p-5 border border-zinc-700">
              Nuevo usuario archivístico registrado.
            </div>

            <div className="bg-zinc-800/70 rounded-2xl p-5 border border-zinc-700">
              Validación de metadatos institucionales realizada.
            </div>

          </div>

        </div>

        {/* ESTADO */}
        <div className="bg-zinc-900/90 border border-zinc-800
        rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-cyan-500/20 p-4 rounded-2xl">
              <FaServer className="text-cyan-400 text-2xl" />
            </div>

            <div>
              <h2 className="text-3xl font-black">
                Estado del sistema
              </h2>

              <p className="text-zinc-500">
                Monitoreo documental institucional
              </p>
            </div>

          </div>

          <div className="space-y-7">

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-lg">Digitalización</span>
                <span className="text-fuchsia-400 font-bold">82%</span>
              </div>

              <div className="w-full bg-zinc-800 rounded-full h-4">
                <div className="bg-fuchsia-600 h-4 rounded-full w-[82%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-lg">Organización documental</span>
                <span className="text-fuchsia-400 font-bold">91%</span>
              </div>

              <div className="w-full bg-zinc-800 rounded-full h-4">
                <div className="bg-fuchsia-600 h-4 rounded-full w-[91%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-lg">Metadatos registrados</span>
                <span className="text-fuchsia-400 font-bold">76%</span>
              </div>

              <div className="w-full bg-zinc-800 rounded-full h-4">
                <div className="bg-fuchsia-600 h-4 rounded-full w-[76%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-lg">Integridad archivística</span>
                <span className="text-emerald-400 font-bold">98%</span>
              </div>

              <div className="w-full bg-zinc-800 rounded-full h-4">
                <div className="bg-emerald-500 h-4 rounded-full w-[98%]"></div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* PANEL INFERIOR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Seguridad */}
        <div className="bg-zinc-900 border border-zinc-800
        rounded-3xl p-8 shadow-xl">

          <div className="flex items-center gap-4 mb-6">

            <div className="bg-emerald-500/20 p-4 rounded-2xl">
              <FaShieldAlt className="text-emerald-400 text-2xl" />
            </div>

            <div>
              <h3 className="text-2xl font-black">
                Seguridad
              </h3>

              <p className="text-zinc-500">
                Protección documental
              </p>
            </div>

          </div>

          <div className="space-y-4 text-zinc-300">

            <div className="flex justify-between">
              <span>Accesos validados</span>
              <span className="text-emerald-400">98%</span>
            </div>

            <div className="flex justify-between">
              <span>Respaldos activos</span>
              <span className="text-cyan-400">24/7</span>
            </div>

            <div className="flex justify-between">
              <span>Integridad documental</span>
              <span className="text-fuchsia-400">Óptima</span>
            </div>

          </div>

        </div>

        {/* Módulos */}
        <div className="bg-zinc-900 border border-zinc-800
        rounded-3xl p-8 shadow-xl">

          <h3 className="text-2xl font-black mb-6">
            Módulos activos
          </h3>

          <div className="space-y-4">

            <div className="flex justify-between bg-zinc-800 rounded-2xl p-4">
              <span>Expedientes</span>
              <span className="text-emerald-400">Activo</span>
            </div>

            <div className="flex justify-between bg-zinc-800 rounded-2xl p-4">
              <span>Metadatos</span>
              <span className="text-emerald-400">Activo</span>
            </div>

            <div className="flex justify-between bg-zinc-800 rounded-2xl p-4">
              <span>Preservación</span>
              <span className="text-emerald-400">Activo</span>
            </div>

          </div>

        </div>

        {/* Accesos */}
        <div className="bg-zinc-900 border border-zinc-800
        rounded-3xl p-8 shadow-xl">

          <h3 className="text-2xl font-black mb-6">
            Accesos rápidos
          </h3>

<div className="grid grid-cols-2 gap-4">

  <button
    onClick={() =>
      window.dispatchEvent(
        new CustomEvent("cambiarVista", {
          detail: "expedientes",
        })
      )
    }
    className="bg-fuchsia-600 hover:bg-fuchsia-700
    rounded-2xl p-5 flex flex-col items-center gap-3
    transition-all duration-300 hover:scale-105">

    <FaPlus />
    Nuevo expediente

  </button>

  <button
    onClick={() =>
      window.dispatchEvent(
        new CustomEvent("cambiarVista", {
          detail: "consulta",
        })
      )
    }
    className="bg-cyan-600 hover:bg-cyan-700
    rounded-2xl p-5 flex flex-col items-center gap-3
    transition-all duration-300 hover:scale-105">

    <FaSearch />
    Consultar

  </button>

  <button
    onClick={() =>
      window.dispatchEvent(
        new CustomEvent("cambiarVista", {
          detail: "transferencias",
        })
      )
    }
    className="bg-emerald-600 hover:bg-emerald-700
    rounded-2xl p-5 flex flex-col items-center gap-3
    transition-all duration-300 hover:scale-105">

    <FaExchangeAlt />
    Transferir

  </button>

  <button
    onClick={() =>
      window.dispatchEvent(
        new CustomEvent("cambiarVista", {
          detail: "metadatos",
        })
      )
    }
    className="bg-orange-500 hover:bg-orange-600
    rounded-2xl p-5 flex flex-col items-center gap-3
    transition-all duration-300 hover:scale-105">

    <FaCloudUploadAlt />
    Digitalizar

  </button>

</div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;