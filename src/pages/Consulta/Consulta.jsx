import { useState } from "react";

import {
  Search,
  Eye,
  Download,
  FileText,
  X,
} from "lucide-react";

function Consulta() {

  const expedientesBase = [
    {
      folio: "EXP-001",
      titulo: "Archivo histórico administrativo",
      fecha: "05/06/2026",
      estado: "Activo",
      responsable: "Carlos Ramírez",
      descripcion:
        "Documentación histórica institucional para consulta archivística.",
    },

    {
      folio: "EXP-002",
      titulo: "Expediente académico digital",
      fecha: "01/06/2026",
      estado: "Proceso",
      responsable: "Itzel Solís",
      descripcion:
        "Expediente académico en digitalización y validación documental.",
    },

    {
      folio: "EXP-003",
      titulo: "Transferencia documental IPN",
      fecha: "28/05/2026",
      estado: "Cerrado",
      responsable: "Andrea Torres",
      descripcion:
        "Transferencia concluida conforme al CADIDO institucional.",
    },

    {
      folio: "EXP-004",
      titulo: "Control archivístico institucional",
      fecha: "22/05/2026",
      estado: "Activo",
      responsable: "Luis Mendoza",
      descripcion:
        "Control y seguimiento de procesos archivísticos institucionales.",
    },

    {
      folio: "EXP-005",
      titulo: "Inventario documental histórico",
      fecha: "19/05/2026",
      estado: "Proceso",
      responsable: "Fernanda Ruiz",
      descripcion:
        "Inventario en revisión para conservación semiactiva.",
    },

    {
      folio: "EXP-006",
      titulo: "Digitalización académica",
      fecha: "17/05/2026",
      estado: "Activo",
      responsable: "Miguel Herrera",
      descripcion:
        "Digitalización y control de expedientes académicos institucionales.",
    },

    {
      folio: "EXP-007",
      titulo: "Preservación documental permanente",
      fecha: "14/05/2026",
      estado: "Cerrado",
      responsable: "Daniela Cruz",
      descripcion:
        "Expediente transferido para preservación histórica institucional.",
    },

    {
      folio: "EXP-008",
      titulo: "Series documentales IPN",
      fecha: "10/05/2026",
      estado: "Activo",
      responsable: "Ricardo López",
      descripcion:
        "Clasificación y organización archivística conforme al CGCA.",
    },

    {
      folio: "EXP-009",
      titulo: "Respaldo archivístico digital",
      fecha: "08/05/2026",
      estado: "Proceso",
      responsable: "Patricia Gómez",
      descripcion:
        "Validación de respaldos documentales y conservación digital.",
    },

    {
      folio: "EXP-010",
      titulo: "Transferencia secundaria",
      fecha: "03/05/2026",
      estado: "Activo",
      responsable: "Mariana Silva",
      descripcion:
        "Documentación técnica y operativa para el desarrollo y mantenimiento institucional.",
    },
  ];

  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");

  const [expedienteSeleccionado, setExpedienteSeleccionado] =
    useState(null);

  const expedientesFiltrados = expedientesBase.filter((exp) => {

    const coincideBusqueda =
      exp.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      exp.folio.toLowerCase().includes(busqueda.toLowerCase()) ||
      exp.responsable.toLowerCase().includes(busqueda.toLowerCase());

    const coincideEstado =
      filtroEstado === "Todos"
        ? true
        : exp.estado === filtroEstado;

    return coincideBusqueda && coincideEstado;
  });

  const descargarDocumento = (expediente) => {

    const contenido = `
SGDE-IPN

Folio: ${expediente.folio}

Título:
${expediente.titulo}

Responsable:
${expediente.responsable}

Estado:
${expediente.estado}

Fecha:
${expediente.fecha}

Descripción:
${expediente.descripcion}
    `;

    const blob = new Blob([contenido], {
      type: "text/plain",
    });

    const enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(blob);

    enlace.download = `${expediente.folio}.txt`;

    enlace.click();
  };

  return (

    <div className="p-10 bg-black min-h-screen text-white">

      {/* HEADER */}

      <div className="text-center mb-14">

        <h1
          className="
            text-7xl
            font-black
            uppercase
            tracking-wide
            mb-5
          "
        >
          CONSULTA DOCUMENTAL
        </h1>

        <p
          className="
            text-2xl
            text-gray-300
            max-w-4xl
            mx-auto
            leading-relaxed
          "
        >
          Exploración y consulta archivística institucional.
        </p>
      </div>

      {/* BUSCADOR */}

      <div className="relative mb-10">

        <Search
          size={26}
          className="
            absolute
            left-6
            top-5
            text-fuchsia-500
          "
        />

        <input
          type="text"
          placeholder="Buscar expediente, folio o responsable..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="
            w-full
            bg-[#090b1a]
            border border-fuchsia-800
            rounded-3xl
            py-5
            pl-16
            pr-6
            text-lg
            text-white
            outline-none
            transition-all
            focus:border-fuchsia-500
            focus:shadow-lg
            focus:shadow-fuchsia-900/20
          "
        />
      </div>

      {/* FILTROS */}

      <div className="flex gap-4 mb-12">

        {["Todos", "Activo", "Proceso", "Cerrado"].map(
          (estado) => (

            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`
                px-7 py-4 rounded-2xl
                font-bold
                text-lg
                transition-all
                duration-300

                ${
                  filtroEstado === estado
                    ? "bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/30"
                    : "bg-[#171b31] text-zinc-300 hover:bg-fuchsia-700"
                }
              `}
            >
              {estado}
            </button>
          )
        )}
      </div>

      {/* TARJETAS */}

      <div className="flex flex-col gap-7">

        {expedientesFiltrados.map((expediente) => (

          <div
            key={expediente.folio}
            className="
              bg-[#090b1a]
              border border-fuchsia-900
              rounded-3xl
              p-7
              flex justify-between items-start
              hover:border-fuchsia-500
              hover:shadow-xl
              hover:shadow-fuchsia-950/20
              transition-all
              duration-300
            "
          >

            <div>

              <p className="text-fuchsia-500 font-bold mb-3 text-lg">
                {expediente.folio}
              </p>

              <h2
                className="
                  text-4xl
                  font-black
                  mb-4
                  text-white
                "
              >
                {expediente.titulo}
              </h2>

              <p className="text-zinc-400 mb-6 text-lg">

                {expediente.fecha}

                <span className="mx-3">•</span>

                {expediente.responsable}

              </p>

              <button
                onClick={() =>
                  setExpedienteSeleccionado(expediente)
                }
                className="
                  flex items-center gap-3
                  bg-[#171b31]
                  hover:bg-fuchsia-700
                  transition-all
                  px-6 py-4
                  rounded-2xl
                  font-semibold
                  text-lg
                "
              >

                <Eye size={20} />

                Visualizar

              </button>
            </div>

            <div>

              <span
                className={`
                  px-6 py-3 rounded-full text-base font-black

                  ${
                    expediente.estado === "Activo"
                      ? "bg-green-500 text-black"
                      : expediente.estado === "Proceso"
                      ? "bg-yellow-400 text-black"
                      : "bg-red-500 text-black"
                  }
                `}
              >
                {expediente.estado}
              </span>

            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}

      {expedienteSeleccionado && (

        <div
          className="
            fixed inset-0
            bg-black/80
            backdrop-blur-md
            flex items-center justify-center
            z-50
          "
        >

          <div
            className="
              bg-[#090b1a]
              border border-fuchsia-900
              rounded-3xl
              w-[720px]
              p-9
              relative
              shadow-2xl
              shadow-fuchsia-950/40
            "
          >

            <button
              onClick={() =>
                setExpedienteSeleccionado(null)
              }
              className="
                absolute top-6 right-6
                text-zinc-400 hover:text-white
                transition-all
              "
            >
              <X size={30} />
            </button>

            <div className="flex items-center gap-5 mb-10">

              <div
                className="
                  bg-fuchsia-600
                  p-5
                  rounded-2xl
                "
              >
                <FileText size={34} />
              </div>

              <div>

                <p className="text-fuchsia-500 font-bold text-lg">
                  {expedienteSeleccionado.folio}
                </p>

                <h2 className="text-5xl font-black">
                  {expedienteSeleccionado.titulo}
                </h2>

              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">

              <div className="bg-[#171b31] p-6 rounded-2xl">

                <p className="text-zinc-400 mb-3 text-lg">
                  Responsable
                </p>

                <p className="text-2xl font-semibold">
                  {expedienteSeleccionado.responsable}
                </p>

              </div>

              <div className="bg-[#171b31] p-6 rounded-2xl">

                <p className="text-zinc-400 mb-3 text-lg">
                  Estado
                </p>

                <span
                  className={`
                    px-5 py-2 rounded-full text-sm font-black

                    ${
                      expedienteSeleccionado.estado ===
                      "Activo"
                        ? "bg-green-500 text-black"
                        : expedienteSeleccionado.estado ===
                          "Proceso"
                        ? "bg-yellow-400 text-black"
                        : "bg-red-500 text-black"
                    }
                  `}
                >
                  {expedienteSeleccionado.estado}
                </span>

              </div>

              <div className="bg-[#171b31] p-6 rounded-2xl">

                <p className="text-zinc-400 mb-3 text-lg">
                  Fecha
                </p>

                <p className="text-2xl font-semibold">
                  {expedienteSeleccionado.fecha}
                </p>

              </div>

              <div className="bg-[#171b31] p-6 rounded-2xl">

                <p className="text-zinc-400 mb-3 text-lg">
                  Folio
                </p>

                <p className="text-2xl font-semibold">
                  {expedienteSeleccionado.folio}
                </p>

              </div>
            </div>

            <div className="bg-[#171b31] p-6 rounded-2xl mb-8">

              <p className="text-zinc-400 mb-4 text-lg">
                Descripción
              </p>

              <p className="text-xl leading-relaxed">
                {expedienteSeleccionado.descripcion}
              </p>

            </div>

            <div className="flex gap-5">

              <button
                onClick={() =>
                  descargarDocumento(
                    expedienteSeleccionado
                  )
                }
                className="
                  flex items-center gap-3
                  bg-fuchsia-600
                  hover:bg-fuchsia-700
                  transition-all
                  px-7 py-4
                  rounded-2xl
                  font-bold
                  text-lg
                "
              >

                <Download size={22} />

                Descargar documento

              </button>

              <button
                onClick={() =>
                  setExpedienteSeleccionado(null)
                }
                className="
                  bg-[#171b31]
                  hover:bg-zinc-700
                  transition-all
                  px-7 py-4
                  rounded-2xl
                  font-semibold
                  text-lg
                "
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Consulta;