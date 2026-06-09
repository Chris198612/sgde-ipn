import {
  ArrowRightLeft,
  CheckCircle2,
  Clock3,
  FileArchive,
} from "lucide-react";

function Transferencias() {
  const transferencias = [
    {
      folio: "TR-001",
      serie: "Expedientes académicos",
      responsable: "Carlos Ramírez",
      tipo: "Primaria",
      fecha: "05/06/2026",
      estado: "Completada",
    },

    {
      folio: "TR-002",
      serie: "Investigación científica",
      responsable: "Andrea Torres",
      tipo: "Secundaria",
      fecha: "28/05/2026",
      estado: "En revisión",
    },

    {
      folio: "TR-003",
      serie: "Planeación institucional",
      responsable: "Itzel Solís",
      tipo: "Primaria",
      fecha: "01/06/2026",
      estado: "Pendiente",
    },

    {
      folio: "TR-004",
      serie: "Control archivístico",
      responsable: "Luis Mendoza",
      tipo: "Primaria",
      fecha: "25/05/2026",
      estado: "Completada",
    },

    {
      folio: "TR-005",
      serie: "Respaldo documental",
      responsable: "Fernanda Ruiz",
      tipo: "Secundaria",
      fecha: "20/05/2026",
      estado: "En revisión",
    },

    {
      folio: "TR-006",
      serie: "Digitalización académica",
      responsable: "Miguel Herrera",
      tipo: "Primaria",
      fecha: "17/05/2026",
      estado: "Completada",
    },

    {
      folio: "TR-007",
      serie: "Preservación documental",
      responsable: "Daniela Cruz",
      tipo: "Secundaria",
      fecha: "15/05/2026",
      estado: "Pendiente",
    },

    {
      folio: "TR-008",
      serie: "Inventario histórico",
      responsable: "Ricardo López",
      tipo: "Primaria",
      fecha: "12/05/2026",
      estado: "Completada",
    },

    {
      folio: "TR-009",
      serie: "Series documentales",
      responsable: "Valeria Gómez",
      tipo: "Secundaria",
      fecha: "10/05/2026",
      estado: "En revisión",
    },

    {
      folio: "TR-010",
      serie: "Archivo histórico IPN",
      responsable: "Mariana Silva",
      tipo: "Secundaria",
      fecha: "06/05/2026",
      estado: "Pendiente",
    },
  ];

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      
      {/* HEADER */}
      <div className="mb-12 text-center">
        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Transferencias Documentales
        </h1>

        <p className="text-gray-400 mt-5 text-xl">
          Gestión archivística de transferencias primarias y secundarias.
        </p>
      </div>

      {/* INDICADORES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* COMPLETADAS */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-green-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <CheckCircle2 size={30} className="text-green-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Transferencias completadas
          </h2>

          <p className="text-6xl font-black text-green-400">
            18
          </p>
        </div>

        {/* EN REVISIÓN */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-yellow-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <Clock3 size={30} className="text-yellow-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            En revisión
          </h2>

          <p className="text-6xl font-black text-yellow-400">
            5
          </p>
        </div>

        {/* PENDIENTES */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-fuchsia-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <FileArchive size={30} className="text-fuchsia-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Pendientes
          </h2>

          <p className="text-6xl font-black text-fuchsia-400">
            7
          </p>
        </div>
      </div>

      {/* TABLA */}
      <div className="bg-[#12131a] rounded-3xl overflow-hidden border border-fuchsia-900 shadow-2xl">
        
        {/* HEADER TABLA */}
        <div className="grid grid-cols-6 gap-4 px-8 py-6 bg-[#1a1c25] font-bold text-lg">
          <p>Folio</p>
          <p>Serie documental</p>
          <p>Responsable</p>
          <p>Tipo</p>
          <p>Fecha</p>
          <p>Estado</p>
        </div>

        {/* FILAS */}
        {transferencias.map((item, index) => (
          <div
            key={index}
            className="
              grid grid-cols-6 gap-4
              px-8 py-6
              border-t border-fuchsia-950
              items-center
              hover:bg-[#181922]
              transition-all duration-300
            "
          >
            <p className="text-fuchsia-400 font-bold text-lg">
              {item.folio}
            </p>

            <p className="font-semibold text-[17px]">
              {item.serie}
            </p>

            <p className="text-gray-300">
              {item.responsable}
            </p>

            <div>
              <span
                className={`
                  inline-flex
                  items-center
                  whitespace-nowrap
                  px-3 py-1.5
                  rounded-full
                  text-xs
                  font-bold
                  ${
                    item.tipo === "Primaria"
                      ? "bg-cyan-500/20 text-cyan-400"
                      : "bg-violet-500/20 text-violet-400"
                  }
                `}
              >
                {item.tipo}
              </span>
            </div>

            <p className="font-medium">
              {item.fecha}
            </p>

            <div>
              <span
                className={`
                  inline-flex
                  items-center
                  whitespace-nowrap
                  px-3 py-1.5
                  rounded-full
                  text-xs
                  font-bold
                  ${
                    item.estado === "Completada"
                      ? "bg-green-500/20 text-green-400"
                      : item.estado === "En revisión"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-fuchsia-500/20 text-fuchsia-400"
                  }
                `}
              >
                {item.estado}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* INFORMACIÓN EXTRA */}
      <div className="mt-12 bg-[#12131a] rounded-3xl p-8 border border-fuchsia-900">
        
        <div className="flex items-center gap-5 mb-7">
          <div className="bg-fuchsia-500/20 p-4 rounded-2xl">
            <ArrowRightLeft size={30} className="text-fuchsia-400" />
          </div>

          <div>
            <h2 className="text-4xl font-black">
              Flujo archivístico institucional
            </h2>

            <p className="text-gray-400 text-lg mt-2">
              Control de transferencias conforme al ciclo vital documental.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          
          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Transferencia primaria
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Movimiento documental desde Archivo de Trámite hacia Archivo de Concentración.
            </p>
          </div>

          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-violet-400">
              Transferencia secundaria
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Envío documental hacia conservación histórica institucional.
            </p>
          </div>

          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-fuchsia-400">
              Control archivístico
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Seguimiento de vigencias documentales y disposición final.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Transferencias;