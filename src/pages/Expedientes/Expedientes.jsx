import { useState } from "react";

import {
  Search,
  Plus,
  Eye,
  Download,
  X,
} from "lucide-react";

function Expedientes() {
  const expedientesIniciales = [
    {
      folio: "EXP-001",
      titulo: "Archivo historico administrativo",
      fecha: "05/06/2026",
      estado: "Activo",
      responsable: "Carlos Ramírez",
    },

    {
      folio: "EXP-002",
      titulo: "Expediente académico digital",
      fecha: "01/06/2026",
      estado: "Proceso",
      responsable: "Itzel Solís",
    },

    {
      folio: "EXP-003",
      titulo: "Transferencia documental IPN",
      fecha: "28/05/2026",
      estado: "Cerrado",
      responsable: "Andrea Torres",
    },

    {
      folio: "EXP-004",
      titulo: "Control archivístico institucional",
      fecha: "22/05/2026",
      estado: "Activo",
      responsable: "Luis Mendoza",
    },

    {
      folio: "EXP-005",
      titulo: "Inventario documental histórico",
      fecha: "19/05/2026",
      estado: "Proceso",
      responsable: "Fernanda Ruiz",
    },

    {
      folio: "EXP-006",
      titulo: "Digitalización académica",
      fecha: "17/05/2026",
      estado: "Activo",
      responsable: "Miguel Herrera",
    },

    {
      folio: "EXP-007",
      titulo: "Preservación documental permanente",
      fecha: "14/05/2026",
      estado: "Cerrado",
      responsable: "Daniela Cruz",
    },

    {
      folio: "EXP-008",
      titulo: "Series documentales IPN",
      fecha: "10/05/2026",
      estado: "Activo",
      responsable: "Ricardo López",
    },

    {
      folio: "EXP-009",
      titulo: "Clasificación archivística",
      fecha: "08/05/2026",
      estado: "Proceso",
      responsable: "Patricia Gómez",
    },

    {
      folio: "EXP-010",
      titulo: "Gestión documental electrónica",
      fecha: "03/05/2026",
      estado: "Activo",
      responsable: "Mariana Silva",
    },
  ];

  const [expedientes, setExpedientes] = useState(
    expedientesIniciales
  );

  const [busqueda, setBusqueda] = useState("");

  const [mostrarModal, setMostrarModal] =
    useState(false);

  const [nuevoExpediente, setNuevoExpediente] =
    useState({
      folio: "",
      titulo: "",
      fecha: "",
      estado: "Activo",
      responsable: "",
    });

  const expedientesFiltrados = expedientes.filter(
    (exp) =>
      exp.folio
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      exp.titulo
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      exp.responsable
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      exp.estado
        .toLowerCase()
        .includes(busqueda.toLowerCase())
  );

  const visualizarExpediente = (expediente) => {
    alert(
      `EXPEDIENTE\n\nFolio: ${expediente.folio}\nTítulo: ${expediente.titulo}\nResponsable: ${expediente.responsable}\nEstado: ${expediente.estado}\nFecha: ${expediente.fecha}`
    );
  };

  const descargarExpediente = (expediente) => {
    const contenido = `
FOLIO: ${expediente.folio}

TÍTULO:
${expediente.titulo}

RESPONSABLE:
${expediente.responsable}

ESTADO:
${expediente.estado}

FECHA:
${expediente.fecha}
    `;

    const blob = new Blob([contenido], {
      type: "text/plain",
    });

    const enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(blob);

    enlace.download = `${expediente.folio}.txt`;

    enlace.click();
  };

  const agregarExpediente = () => {
    if (
      !nuevoExpediente.folio ||
      !nuevoExpediente.titulo ||
      !nuevoExpediente.responsable ||
      !nuevoExpediente.fecha
    ) {
      alert("Completa todos los campos.");
      return;
    }

    setExpedientes([
  ...expedientes,
  nuevoExpediente,
]);

    setNuevoExpediente({
      folio: "",
      titulo: "",
      fecha: "",
      estado: "Activo",
      responsable: "",
    });

    setMostrarModal(false);
  };

  return (
    <div className="p-8 bg-black min-h-screen text-white">
<div className="mb-12 relative">

  <div className="text-center">
    <h1
      className="
        text-7xl
        font-black
        uppercase
        tracking-wide
        leading-tight
      "
    >
      EXPEDIENTES ELECTRÓNICOS
    </h1>

    <p
      className="
        text-gray-400
        mt-4
        text-2xl
        font-medium
      "
    >
      Gestión avanzada de expedientes electrónicos.
    </p>
  </div>

  <div className="flex justify-end mt-8">
    <button
      onClick={() => setMostrarModal(true)}
      className="
        bg-fuchsia-600
        hover:bg-fuchsia-700
        hover:scale-105
        transition-all
        duration-300
        px-7 py-4
        rounded-2xl
        font-bold
        flex items-center gap-3
        shadow-lg
        shadow-fuchsia-900/30
      "
    >
      <Plus size={20} />
      Nuevo expediente
    </button>
  </div>

</div>

      <div
        className="
          bg-[#10111c]
          rounded-3xl
          p-4
          flex items-center gap-3
          mb-8
          border border-fuchsia-900
        "
      >
        <Search className="text-fuchsia-500" />

        <input
          type="text"
          placeholder="Buscar expediente..."
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
          className="
            bg-transparent
            outline-none
            w-full
            text-white
          "
        />
      </div>

      <div
        className="
          bg-[#10111c]
          rounded-3xl
          overflow-hidden
          border border-fuchsia-900
        "
      >
        <table className="w-full">
          <thead className="bg-[#171a2b]">
            <tr className="text-left">
              <th className="p-6">Folio</th>
              <th className="p-6">Título</th>
              <th className="p-6">Fecha</th>
              <th className="p-6">Estado</th>
              <th className="p-6">Responsable</th>
              <th className="p-6">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {expedientesFiltrados.map(
              (expediente, index) => (
                <tr
                  key={index}
                  className="
                    border-t border-fuchsia-950
                    hover:bg-[#181b2e]
                    transition-all
                  "
                >
                  <td className="p-6 text-fuchsia-400 font-bold">
                    {expediente.folio}
                  </td>

                  <td className="p-6">
                    {expediente.titulo}
                  </td>

                  <td className="p-6 text-gray-300">
                    {expediente.fecha}
                  </td>

                  <td className="p-6">
                    <span
                      className={`
                        px-4 py-2 rounded-full text-sm font-bold
                        ${
                          expediente.estado ===
                          "Activo"
                            ? "bg-green-500 text-black"
                            : expediente.estado ===
                              "Proceso"
                            ? "bg-yellow-400 text-black"
                            : "bg-red-500 text-black"
                        }
                      `}
                    >
                      {expediente.estado}
                    </span>
                  </td>

                  <td className="p-6">
                    {expediente.responsable}
                  </td>

                  <td className="p-6">
                    <div className="flex gap-4">
                      <button
                        onClick={() =>
                          visualizarExpediente(
                            expediente
                          )
                        }
                        className="
                          text-fuchsia-400
                          hover:text-fuchsia-300
                        "
                      >
                        <Eye size={20} />
                      </button>

                      <button
                        onClick={() =>
                          descargarExpediente(
                            expediente
                          )
                        }
                        className="
                          text-fuchsia-400
                          hover:text-fuchsia-300
                        "
                      >
                        <Download size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {mostrarModal && (
        <div
          className="
            fixed inset-0
            bg-black/70
            flex items-center justify-center
            z-50
          "
        >
          <div
            className="
              bg-[#111827]
              w-full
              max-w-2xl
              rounded-3xl
              p-8
              border border-fuchsia-900
            "
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black">
                Nuevo expediente
              </h2>

              <button
                onClick={() =>
                  setMostrarModal(false)
                }
              >
                <X />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Folio"
                value={nuevoExpediente.folio}
                onChange={(e) =>
                  setNuevoExpediente({
                    ...nuevoExpediente,
                    folio: e.target.value,
                  })
                }
                className="
                  bg-[#1a1d31]
                  p-4
                  rounded-2xl
                  outline-none
                "
              />

              <input
                type="text"
                placeholder="Responsable"
                value={nuevoExpediente.responsable}
                onChange={(e) =>
                  setNuevoExpediente({
                    ...nuevoExpediente,
                    responsable:
                      e.target.value,
                  })
                }
                className="
                  bg-[#1a1d31]
                  p-4
                  rounded-2xl
                  outline-none
                "
              />

              <input
                type="text"
                placeholder="Título"
                value={nuevoExpediente.titulo}
                onChange={(e) =>
                  setNuevoExpediente({
                    ...nuevoExpediente,
                    titulo: e.target.value,
                  })
                }
                className="
                  bg-[#1a1d31]
                  p-4
                  rounded-2xl
                  outline-none
                  col-span-2
                "
              />

              <input
                type="date"
                value={nuevoExpediente.fecha}
                onChange={(e) =>
                  setNuevoExpediente({
                    ...nuevoExpediente,
                    fecha: e.target.value,
                  })
                }
                className="
                  bg-[#1a1d31]
                  p-4
                  rounded-2xl
                  outline-none
                "
              />

              <select
                value={nuevoExpediente.estado}
                onChange={(e) =>
                  setNuevoExpediente({
                    ...nuevoExpediente,
                    estado: e.target.value,
                  })
                }
                className="
                  bg-[#1a1d31]
                  p-4
                  rounded-2xl
                  outline-none
                "
              >
                <option>Activo</option>
                <option>Proceso</option>
                <option>Cerrado</option>
              </select>
            </div>

            <button
              onClick={agregarExpediente}
              className="
                mt-8
                w-full
                bg-fuchsia-600
                hover:bg-fuchsia-700
                transition-all
                p-4
                rounded-2xl
                font-bold
              "
            >
              Guardar expediente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Expedientes;