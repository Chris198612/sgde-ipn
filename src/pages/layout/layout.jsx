import {
  LayoutDashboard,
  FolderOpen,
  Database,
  Search,
  Shield,
  FileStack,
  Bookmark,
  ArrowRightLeft,
  Archive,
  Settings,
  GitBranch,
} from "lucide-react";

function Layout({ setVistaActual }) {
  const menu = [
    {
      nombre: "Panel",
      icono: <LayoutDashboard size={20} />,
      vista: "dashboard",
    },

    {
      nombre: "Expedientes",
      icono: <FolderOpen size={20} />,
      vista: "expedientes",
    },

    {
      nombre: "Metadatos",
      icono: <Database size={20} />,
      vista: "metadatos",
    },

    {
      nombre: "Consulta documental",
      icono: <Search size={20} />,
      vista: "consulta",
    },

    {
      nombre: "CGCA",
      icono: <Bookmark size={20} />,
      vista: "cgca",
    },

    {
      nombre: "CADIDO",
      icono: <FileStack size={20} />,
      vista: "cadido",
    },

    {
      nombre: "Transferencias",
      icono: <ArrowRightLeft size={20} />,
      vista: "transferencias",
    },

    {
      nombre: "Preservación",
      icono: <Archive size={20} />,
      vista: "preservacion",
    },

    {
      nombre: "Ciclo documental",
      icono: <GitBranch size={20} />,
      vista: "ciclo",
    },

    {
      nombre: "Administración",
      icono: <Shield size={20} />,
      vista: "administracion",
    },

    {
      nombre: "Configuración",
      icono: <Settings size={20} />,
      vista: "configuracion",
    },
  ];

  return (
    <aside
      className="
        w-[240px]
        min-h-screen
        bg-gradient-to-b
        from-[#4a002f]
        via-[#5b003b]
        to-[#2b001d]
        border-r
        border-fuchsia-900/40
        shadow-[0_0_40px_rgba(255,0,140,0.10)]
        backdrop-blur-xl
        p-5
        flex
        flex-col
        relative
        overflow-hidden
      "
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-fuchsia-500 rounded-full blur-3xl" />

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mb-10 text-center">
        <h1
          className="
            text-white
            text-6xl
            font-black
            leading-none
            tracking-tight
            drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]
          "
        >
          SGDE-
          <br />
          IPN
        </h1>

        <div className="mt-3 h-[2px] w-20 mx-auto bg-gradient-to-r from-fuchsia-500 to-purple-500 rounded-full" />
      </div>

      <nav className="relative z-10 flex flex-col gap-4 overflow-y-auto pr-1">
        {menu.map((item, index) => (
          <button
            key={index}
            onClick={() => setVistaActual(item.vista)}
            className="
              group
              relative
              flex
              items-center
              gap-4
              bg-white/[0.06]
              hover:bg-gradient-to-r
              hover:from-fuchsia-700
              hover:to-purple-700
              border
              border-white/5
              hover:border-fuchsia-400/40
              transition-all
              duration-300
              text-white
              px-5
              py-4
              rounded-2xl
              font-semibold
              text-left
              w-full
              overflow-hidden
              shadow-lg
              hover:shadow-fuchsia-500/20
              hover:-translate-y-[2px]
            "
          >
            <div
              className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-300
                bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.12),transparent_60%)]
              "
            />

            <div className="relative z-10 text-fuchsia-200 group-hover:text-white transition-colors">
              {item.icono}
            </div>

            <span
              className="
                relative
                z-10
                text-[15px]
                tracking-wide
              "
            >
              {item.nombre}
            </span>
          </button>
        ))}
      </nav>

      <div className="relative z-10 mt-auto pt-8">
        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-fuchsia-500/20
            bg-gradient-to-br
            from-white/[0.08]
            to-white/[0.03]
            backdrop-blur-xl
            p-5
            shadow-[0_0_25px_rgba(255,0,170,0.12)]
          "
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/10 blur-2xl rounded-full" />

          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />

            <span className="text-emerald-300 text-xs font-semibold tracking-widest">
              ONLINE
            </span>
          </div>

          <p className="text-fuchsia-100 text-sm text-center leading-relaxed">
            Sistema archivístico institucional
          </p>

          <p className="text-white font-black text-xl text-center mt-2 tracking-wide">
            SGDE-IPN
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Layout;