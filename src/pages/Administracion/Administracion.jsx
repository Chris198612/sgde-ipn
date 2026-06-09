import {
  FaUserShield,
  FaUsers,
  FaServer,
  FaLock,
  FaCheckCircle,
  FaClock,
  FaDatabase,
} from "react-icons/fa";

function Administracion() {

  const usuarios = [
    {
      nombre: "Administrador general",
      rol: "Control total del sistema",
      estado: "Activo",
    },

    {
      nombre: "Archivista digital",
      rol: "Gestión documental",
      estado: "Activo",
    },

    {
      nombre: "Supervisor documental",
      rol: "Validación archivística",
      estado: "En revisión",
    },

    {
      nombre: "Consulta pública",
      rol: "Acceso restringido",
      estado: "Limitado",
    },
  ];

  const actividad = [
    "Nuevo usuario institucional registrado.",
    "Transferencia documental autorizada.",
    "Respaldo automático completado.",
    "Metadatos sincronizados correctamente.",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">

      {/* HEADER */}
      <div className="mb-14 text-center">

        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Administración
        </h1>

        <p className="text-zinc-400 text-xl mt-5 max-w-4xl mx-auto leading-relaxed">
          Control institucional y supervisión del sistema documental.
        </p>
      </div>

      {/* ESTADO GENERAL */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-7 hover:border-fuchsia-500 transition-all duration-300 shadow-xl">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-zinc-400 text-lg mb-3">
                Usuarios activos
              </p>

              <h2 className="text-6xl font-black text-fuchsia-500">
                24
              </h2>
            </div>

            <FaUsers className="text-5xl text-fuchsia-500" />
          </div>
        </div>

        <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-7 hover:border-emerald-500 transition-all duration-300 shadow-xl">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-zinc-400 text-lg mb-3">
                Seguridad documental
              </p>

              <h2 className="text-6xl font-black text-emerald-400">
                98%
              </h2>
            </div>

            <FaLock className="text-5xl text-emerald-400" />
          </div>
        </div>

        <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-7 hover:border-cyan-500 transition-all duration-300 shadow-xl">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-zinc-400 text-lg mb-3">
                Servidor institucional
              </p>

              <h2 className="text-5xl font-black text-cyan-400">
                ONLINE
              </h2>
            </div>

            <FaServer className="text-5xl text-cyan-400" />
          </div>
        </div>
      </div>

      {/* PANEL PRINCIPAL */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* USUARIOS */}
        <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-8 shadow-xl">

          <div className="flex items-center gap-5 mb-8">

            <div className="bg-fuchsia-600/20 p-4 rounded-2xl">
              <FaUserShield className="text-3xl text-fuchsia-400" />
            </div>

            <div>

              <h2 className="text-4xl font-black text-white">
                Usuarios y permisos
              </h2>

              <p className="text-zinc-400 text-lg mt-1">
                Administración de perfiles institucionales.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">

            {usuarios.map((usuario, index) => (

              <div
                key={index}
                className="
                  bg-[#1a1b24]
                  border border-[#2a2d3d]
                  rounded-2xl
                  p-5
                  hover:border-fuchsia-500
                  hover:bg-[#1e202b]
                  transition-all duration-300
                "
              >

                <div className="flex justify-between items-center gap-4">

                  <div>

                    <h3 className="text-2xl font-bold text-white mb-2">
                      {usuario.nombre}
                    </h3>

                    <p className="text-zinc-400 text-lg">
                      {usuario.rol}
                    </p>
                  </div>

                  <span className="bg-fuchsia-600/20 text-fuchsia-300 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap">
                    {usuario.estado}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMNA DERECHA */}
        <div className="flex flex-col gap-6">

          {/* ESTADO */}
          <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-8 shadow-xl">

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-cyan-500/20 p-4 rounded-2xl">
                <FaDatabase className="text-3xl text-cyan-400" />
              </div>

              <div>

                <h2 className="text-4xl font-black text-white">
                  Estado del sistema
                </h2>

                <p className="text-zinc-400 text-lg mt-1">
                  Monitoreo institucional en tiempo real.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">

              <div>

                <div className="flex justify-between mb-3 text-lg">
                  <span className="text-white">
                    Integridad documental
                  </span>

                  <span className="text-zinc-300">
                    96%
                  </span>
                </div>

                <div className="w-full bg-[#242634] rounded-full h-4 overflow-hidden">
                  <div className="bg-fuchsia-500 h-4 rounded-full w-[96%]"></div>
                </div>
              </div>

              <div>

                <div className="flex justify-between mb-3 text-lg">
                  <span className="text-white">
                    Respaldos automáticos
                  </span>

                  <span className="text-zinc-300">
                    89%
                  </span>
                </div>

                <div className="w-full bg-[#242634] rounded-full h-4 overflow-hidden">
                  <div className="bg-cyan-400 h-4 rounded-full w-[89%]"></div>
                </div>
              </div>

              <div>

                <div className="flex justify-between mb-3 text-lg">
                  <span className="text-white">
                    Sincronización metadata
                  </span>

                  <span className="text-zinc-300">
                    92%
                  </span>
                </div>

                <div className="w-full bg-[#242634] rounded-full h-4 overflow-hidden">
                  <div className="bg-emerald-500 h-4 rounded-full w-[92%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* ACTIVIDAD */}
          <div className="bg-[#12131a] border border-[#232533] rounded-3xl p-8 shadow-xl">

            <div className="flex items-center gap-5 mb-8">

              <div className="bg-emerald-500/20 p-4 rounded-2xl">
                <FaClock className="text-3xl text-emerald-400" />
              </div>

              <div>

                <h2 className="text-4xl font-black text-white">
                  Actividad reciente
                </h2>

                <p className="text-zinc-400 text-lg mt-1">
                  Eventos administrativos recientes.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">

              {actividad.map((item, index) => (

                <div
                  key={index}
                  className="
                    bg-[#1a1b24]
                    border border-[#2a2d3d]
                    rounded-2xl
                    p-5
                    flex items-center gap-4
                    hover:border-emerald-500
                    transition-all duration-300
                  "
                >

                  <FaCheckCircle className="text-emerald-400 text-xl shrink-0" />

                  <p className="text-zinc-200 text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Administracion;