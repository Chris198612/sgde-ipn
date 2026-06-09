import {
  FilePlus2,
  ScanLine,
  FolderTree,
  ClipboardCheck,
  ArrowRightLeft,
  ShieldCheck,
  ArchiveX,
} from "lucide-react";

function CicloDocumental() {
  const etapas = [
    {
      titulo: "Creación y recepción",
      descripcion:
        "Ingreso de documentos electrónicos internos y externos al SGDE-IPN.",
      icono: <FilePlus2 size={30} />,
      color: "from-fuchsia-700 to-pink-600",
    },

    {
      titulo: "Captura e incorporación",
      descripcion:
        "Digitalización, carga documental y asignación de metadatos.",
      icono: <ScanLine size={30} />,
      color: "from-violet-700 to-fuchsia-600",
    },

    {
      titulo: "Clasificación documental",
      descripcion:
        "Organización archivística conforme al CGCA institucional.",
      icono: <FolderTree size={30} />,
      color: "from-indigo-700 to-purple-600",
    },

    {
      titulo: "Trámite y gestión",
      descripcion:
        "Control, seguimiento y administración de expedientes electrónicos.",
      icono: <ClipboardCheck size={30} />,
      color: "from-blue-700 to-indigo-600",
    },

    {
      titulo: "Transferencia documental",
      descripcion:
        "Transferencia primaria y secundaria entre archivos.",
      icono: <ArrowRightLeft size={30} />,
      color: "from-cyan-700 to-blue-600",
    },

    {
      titulo: "Preservación digital",
      descripcion:
        "Garantía de integridad, autenticidad y disponibilidad documental.",
      icono: <ShieldCheck size={30} />,
      color: "from-emerald-700 to-teal-600",
    },

    {
      titulo: "Disposición final",
      descripcion:
        "Conservación permanente o baja documental conforme al CADIDO.",
      icono: <ArchiveX size={30} />,
      color: "from-rose-700 to-red-600",
      especial: true,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">

      {/* HEADER */}
      <div className="mb-14 text-center">
        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Ciclo Vital del Documento Electrónico
        </h1>

        <p className="text-zinc-400 text-xl mt-5 max-w-5xl mx-auto leading-relaxed">
          Gestión integral del ciclo documental institucional dentro
          del Sistema de Gestión de Documentos Electrónicos del IPN.
        </p>
      </div>

      {/* FLUJO */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

        {etapas.map((etapa, index) => (
          <div
            key={index}
            className={`
              bg-[#12131a]
              border border-zinc-800
              rounded-3xl
              p-7
              hover:border-fuchsia-600
              hover:bg-[#181922]
              transition-all duration-300
              shadow-xl

              ${
                etapa.especial
                  ? "xl:col-span-3 md:col-span-2 text-center"
                  : ""
              }
            `}
          >
            {/* ICONO */}
            <div
              className={`
                w-16 h-16 rounded-2xl mb-6
                flex items-center justify-center
                bg-gradient-to-br ${etapa.color}

                ${
                  etapa.especial
                    ? "mx-auto"
                    : ""
                }
              `}
            >
              {etapa.icono}
            </div>

            {/* TÍTULO */}
            <h2 className="text-3xl font-black mb-4">
              {etapa.titulo}
            </h2>

            {/* DESCRIPCIÓN */}
            <p
              className={`
                text-zinc-400
                leading-relaxed
                text-lg

                ${
                  etapa.especial
                    ? "max-w-3xl mx-auto"
                    : ""
                }
              `}
            >
              {etapa.descripcion}
            </p>

            {/* BARRA DECORATIVA */}
            <div
              className={`
                h-1 rounded-full mt-8
                bg-gradient-to-r ${etapa.color}

                ${
                  etapa.especial
                    ? "max-w-sm mx-auto"
                    : "w-full"
                }
              `}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CicloDocumental;