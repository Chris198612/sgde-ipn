import {
  FaDatabase,
  FaFileAlt,
  FaCalendarAlt,
  FaFolderOpen,
  FaLock,
  FaCloud,
  FaTag,
  FaArchive,
  FaMapMarkerAlt,
  FaUserTie,
} from "react-icons/fa";

function Metadatos() {

  const metadatos = [
    {
      icono: <FaFileAlt />,
      titulo: "Identificador documental",
      valor: "EXP-001",
      descripcion: "Código único de identificación documental",
    },

    {
      icono: <FaTag />,
      titulo: "Título",
      valor: "Expediente académico digital",
      descripcion: "Nombre principal del documento",
    },

    {
      icono: <FaUserTie />,
      titulo: "Productor",
      valor: "Departamento académico IPN",
      descripcion: "Área responsable del documento",
    },

    {
      icono: <FaCalendarAlt />,
      titulo: "Fecha de creación",
      valor: "01/06/2026",
      descripcion: "Fecha de generación documental",
    },

    {
      icono: <FaFolderOpen />,
      titulo: "Tipo documental",
      valor: "Expediente electrónico",
      descripcion: "Clasificación documental",
    },

    {
      icono: <FaArchive />,
      titulo: "Serie documental",
      valor: "Expedientes estudiantiles",
      descripcion: "Serie archivística institucional",
    },

    {
      icono: <FaLock />,
      titulo: "Nivel de acceso",
      valor: "Reservado",
      descripcion: "Control de acceso documental",
    },

    {
      icono: <FaCloud />,
      titulo: "Formato digital",
      valor: "PDF / XML",
      descripcion: "Formato electrónico almacenado",
    },

    {
      icono: <FaDatabase />,
      titulo: "Estado de conservación",
      valor: "Óptimo",
      descripcion: "Condición del documento digital",
    },

    {
      icono: <FaMapMarkerAlt />,
      titulo: "Ubicación electrónica",
      valor: "/repositorio/ipn/exp002",
      descripcion: "Ruta documental electrónica",
    },
  ];

  return (

    <div className="p-10 w-full bg-black min-h-screen text-white">

      {/* ENCABEZADO */}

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
          METADATOS ARCHIVÍSTICOS
        </h1>

        <p
          className="
            text-gray-300
            text-2xl
            font-medium
            max-w-4xl
            mx-auto
          "
        >
          Administración estructurada de información documental institucional.
        </p>
      </div>

      {/* PANEL SUPERIOR */}

      <div
        className="
          bg-[#12131a]
          border border-fuchsia-900
          rounded-3xl
          p-10
          mb-12
          shadow-2xl
          shadow-fuchsia-950/20
        "
      >

        <div className="flex items-center justify-between">

          <div>

            <p
              className="
                text-fuchsia-400
                mb-3
                text-lg
                font-bold
                tracking-widest
              "
            >
              PERFIL DOCUMENTAL
            </p>

            <h2
              className="
                text-5xl
                font-black
                mb-5
              "
            >
              Expediente académico digital
            </h2>

            <p
              className="
                text-gray-300
                text-xl
                leading-relaxed
              "
            >
              Sistema de organización y recuperación archivística.
            </p>

          </div>

          <div
            className="
              bg-fuchsia-600/20
              border border-fuchsia-500
              p-8
              rounded-3xl
              shadow-lg
              shadow-fuchsia-900/30
            "
          >

            <FaDatabase className="text-7xl text-fuchsia-500" />

          </div>
        </div>
      </div>

      {/* GRID */}

      <div className="grid grid-cols-2 gap-7">

        {metadatos.map((item, index) => (

          <div
            key={index}
            className="
              bg-[#12131a]
              border border-[#232533]
              rounded-3xl
              p-7
              hover:border-fuchsia-500
              hover:scale-[1.02]
              hover:shadow-xl
              hover:shadow-fuchsia-950/20
              transition-all
              duration-300
            "
          >

            <div className="flex items-start gap-5">

              <div
                className="
                  bg-fuchsia-600/20
                  p-5
                  rounded-2xl
                  text-fuchsia-500
                  text-3xl
                  shrink-0
                "
              >
                {item.icono}
              </div>

              <div className="flex-1">

                <p
                  className="
                    text-gray-300
                    mb-3
                    text-lg
                    font-medium
                  "
                >
                  {item.titulo}
                </p>

                <h3
                  className="
                    text-3xl
                    font-black
                    mb-4
                    break-words
                    leading-snug
                    text-white
                  "
                >
                  {item.valor}
                </h3>

                <p
                  className="
                    text-base
                    text-gray-400
                    leading-relaxed
                  "
                >
                  {item.descripcion}
                </p>

              </div>
            </div>
          </div>

        ))}
      </div>

    </div>
  );
}

export default Metadatos;