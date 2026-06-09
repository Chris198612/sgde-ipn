import {
  Settings,
  ShieldCheck,
  Bell,
  Database,
  ServerCog,
  LockKeyhole,
} from "lucide-react";

function Configuracion() {
  return (
    <div className="p-8 text-white bg-black min-h-screen">

      {/* HEADER */}
      <div className="mb-14 text-center">

        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Configuración del Sistema
        </h1>

        <p className="text-zinc-400 mt-5 text-xl max-w-4xl mx-auto leading-relaxed">
          Parámetros institucionales y control operativo del SGDE-IPN.
        </p>
      </div>

      {/* TARJETAS SUPERIORES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* SISTEMA */}
        <div className="
          bg-[#12131a]
          rounded-3xl
          p-7
          border border-[#232533]
          hover:border-fuchsia-500
          transition-all duration-300
          shadow-xl
        ">

          <div className="bg-fuchsia-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <Settings size={30} className="text-fuchsia-400" />
          </div>

          <h2 className="text-3xl font-black text-white mb-3">
            Sistema activo
          </h2>

          <p className="text-5xl font-black text-fuchsia-400">
            SGDE-IPN
          </p>

          <p className="text-zinc-400 mt-4 text-lg">
            Versión institucional 2.0
          </p>
        </div>

        {/* SEGURIDAD */}
        <div className="
          bg-[#12131a]
          rounded-3xl
          p-7
          border border-[#232533]
          hover:border-green-500
          transition-all duration-300
          shadow-xl
        ">

          <div className="bg-green-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={30} className="text-green-400" />
          </div>

          <h2 className="text-3xl font-black text-white mb-3">
            Seguridad documental
          </h2>

          <p className="text-6xl font-black text-green-400">
            98%
          </p>

          <p className="text-zinc-400 mt-4 text-lg">
            Protección archivística validada
          </p>
        </div>

        {/* SERVIDOR */}
        <div className="
          bg-[#12131a]
          rounded-3xl
          p-7
          border border-[#232533]
          hover:border-cyan-500
          transition-all duration-300
          shadow-xl
        ">

          <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <ServerCog size={30} className="text-cyan-400" />
          </div>

          <h2 className="text-3xl font-black text-white mb-3">
            Estado operativo
          </h2>

          <p className="text-6xl font-black text-cyan-400">
            Óptimo
          </p>

          <p className="text-zinc-400 mt-4 text-lg">
            Servicios institucionales activos
          </p>
        </div>
      </div>

      {/* PANEL CENTRAL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* CONFIGURACIÓN GENERAL */}
        <div className="
          bg-[#12131a]
          rounded-3xl
          p-8
          border border-[#232533]
          hover:border-fuchsia-500
          transition-all duration-300
          shadow-xl
        ">

          <div className="flex items-center gap-5 mb-8">

            <div className="bg-fuchsia-500/20 p-4 rounded-2xl">
              <Database size={30} className="text-fuchsia-400" />
            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                Configuración general
              </h2>

              <p className="text-zinc-400 text-lg mt-1">
                Parámetros administrativos institucionales.
              </p>
            </div>
          </div>

          <div className="space-y-6">

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              hover:border-fuchsia-500
              transition-all duration-300
            ">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                Unidad académica
              </p>

              <h3 className="text-2xl font-bold text-white mt-2">
                Instituto Politécnico Nacional
              </h3>
            </div>

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              hover:border-cyan-500
              transition-all duration-300
            ">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                Almacenamiento digital
              </p>

              <h3 className="text-2xl font-bold text-cyan-400 mt-2">
                82% utilizado
              </h3>
            </div>

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              hover:border-green-500
              transition-all duration-300
            ">

              <p className="text-zinc-400 text-sm uppercase tracking-wide">
                Respaldo automático
              </p>

              <h3 className="text-2xl font-bold text-green-400 mt-2">
                Activado
              </h3>
            </div>
          </div>
        </div>

        {/* SEGURIDAD */}
        <div className="
          bg-[#12131a]
          rounded-3xl
          p-8
          border border-[#232533]
          hover:border-green-500
          transition-all duration-300
          shadow-xl
        ">

          <div className="flex items-center gap-5 mb-8">

            <div className="bg-green-500/20 p-4 rounded-2xl">
              <LockKeyhole size={30} className="text-green-400" />
            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                Seguridad institucional
              </h2>

              <p className="text-zinc-400 text-lg mt-1">
                Protección y autenticación documental.
              </p>
            </div>
          </div>

          <div className="space-y-6">

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              flex justify-between items-center
              hover:border-green-500
              transition-all duration-300
            ">

              <div>

                <p className="text-zinc-400 text-sm uppercase tracking-wide">
                  Cifrado documental
                </p>

                <h3 className="text-2xl font-bold text-white mt-2">
                  AES-256
                </h3>
              </div>

              <span className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full font-bold">
                Activo
              </span>
            </div>

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              flex justify-between items-center
              hover:border-cyan-500
              transition-all duration-300
            ">

              <div>

                <p className="text-zinc-400 text-sm uppercase tracking-wide">
                  Control de accesos
                </p>

                <h3 className="text-2xl font-bold text-white mt-2">
                  Validado
                </h3>
              </div>

              <span className="bg-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full font-bold">
                Seguro
              </span>
            </div>

            <div className="
              bg-[#1a1c25]
              border border-[#2a2d3d]
              rounded-2xl
              p-6
              flex justify-between items-center
              hover:border-fuchsia-500
              transition-all duration-300
            ">

              <div>

                <p className="text-zinc-400 text-sm uppercase tracking-wide">
                  Auditoría archivística
                </p>

                <h3 className="text-2xl font-bold text-white mt-2">
                  Actualizada
                </h3>
              </div>

              <span className="bg-fuchsia-500/20 text-fuchsia-400 px-5 py-2 rounded-full font-bold">
                Vigente
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL INFERIOR */}
      <div className="
        mt-10
        bg-[#12131a]
        rounded-3xl
        p-8
        border border-[#232533]
        hover:border-yellow-500
        transition-all duration-300
        shadow-xl
      ">

        <div className="flex items-center gap-5 mb-8">

          <div className="bg-yellow-500/20 p-4 rounded-2xl">
            <Bell size={30} className="text-yellow-400" />
          </div>

          <div>

            <h2 className="text-4xl font-black text-white">
              Notificaciones del sistema
            </h2>

            <p className="text-zinc-400 text-lg mt-1">
              Estado reciente de servicios y monitoreo institucional.
            </p>
          </div>
        </div>

        <div className="space-y-4">

          <div className="
            bg-[#1a1c25]
            border border-[#2a2d3d]
            rounded-2xl
            p-5
            hover:border-green-500
            transition-all duration-300
            text-lg
            text-zinc-200
          ">
            ✅ Respaldo documental ejecutado correctamente.
          </div>

          <div className="
            bg-[#1a1c25]
            border border-[#2a2d3d]
            rounded-2xl
            p-5
            hover:border-cyan-500
            transition-all duration-300
            text-lg
            text-zinc-200
          ">
            🔐 Verificación de integridad archivística completada.
          </div>

          <div className="
            bg-[#1a1c25]
            border border-[#2a2d3d]
            rounded-2xl
            p-5
            hover:border-fuchsia-500
            transition-all duration-300
            text-lg
            text-zinc-200
          ">
            📁 Actualización de metadatos institucionales realizada.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Configuracion;