import {
  ShieldCheck,
  DatabaseBackup,
  HardDriveDownload,
  FileCheck2,
} from "lucide-react";

function Preservacion() {
  const archivos = [
    {
      nombre: "Expediente académico",
      formato: "PDF/A",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Investigación científica",
      formato: "XML",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Planeación institucional",
      formato: "DOCX",
      integridad: "Pendiente",
      respaldo: "En proceso",
      estado: "Revisión",
    },

    {
      nombre: "Archivo histórico administrativo",
      formato: "PDF/A",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Inventario documental",
      formato: "XLSX",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Transferencia secundaria",
      formato: "PDF",
      integridad: "Pendiente",
      respaldo: "En proceso",
      estado: "Revisión",
    },

    {
      nombre: "Series documentales",
      formato: "XML",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Digitalización académica",
      formato: "PDF/A",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },

    {
      nombre: "Control archivístico",
      formato: "DOCX",
      integridad: "Pendiente",
      respaldo: "En proceso",
      estado: "Revisión",
    },

    {
      nombre: "Preservación histórica IPN",
      formato: "TIFF",
      integridad: "Validada",
      respaldo: "Disponible",
      estado: "Seguro",
    },
  ];

  return (
    <div className="p-8 text-white bg-black min-h-screen">

      {/* HEADER */}
      <div className="mb-12 text-center">
        <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
          Preservación Digital
        </h1>

        <p className="text-gray-400 mt-5 text-xl">
          Protección archivística para garantizar autenticidad,
          integridad y disponibilidad documental.
        </p>
      </div>

      {/* INDICADORES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* DOCUMENTOS */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <FileCheck2 size={30} className="text-cyan-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Documentos preservados
          </h2>

          <p className="text-6xl font-black text-cyan-400">
            1,248
          </p>
        </div>

        {/* INTEGRIDAD */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-green-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <ShieldCheck size={30} className="text-green-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Integridad validada
          </h2>

          <p className="text-6xl font-black text-green-400">
            96%
          </p>
        </div>

        {/* RESPALDOS */}
        <div className="bg-[#12131a] rounded-3xl p-7 border border-fuchsia-900 hover:border-fuchsia-700 transition-all duration-300">
          <div className="bg-fuchsia-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
            <DatabaseBackup size={30} className="text-fuchsia-400" />
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Copias de respaldo
          </h2>

          <p className="text-6xl font-black text-fuchsia-400">
            342
          </p>
        </div>
      </div>

      {/* TABLA */}
      <div className="bg-[#12131a] rounded-3xl overflow-hidden border border-fuchsia-900 shadow-2xl">

        {/* ENCABEZADO */}
        <div className="grid grid-cols-5 gap-4 px-8 py-6 bg-[#1a1c25] font-bold text-lg">
          <p>Documento</p>
          <p>Formato</p>
          <p>Integridad</p>
          <p>Respaldo</p>
          <p>Estado</p>
        </div>

        {/* FILAS */}
        {archivos.map((item, index) => (
          <div
            key={index}
            className="
              grid grid-cols-5 gap-4
              px-8 py-6
              border-t border-fuchsia-950
              items-center
              hover:bg-[#181922]
              transition-all duration-300
            "
          >
            <p className="font-semibold text-[17px]">
              {item.nombre}
            </p>

            <p className="text-cyan-400 font-bold text-lg">
              {item.formato}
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
                    item.integridad === "Validada"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }
                `}
              >
                {item.integridad}
              </span>
            </div>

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
                    item.respaldo === "Disponible"
                      ? "bg-cyan-500/20 text-cyan-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }
                `}
              >
                {item.respaldo}
              </span>
            </div>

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
                    item.estado === "Seguro"
                      ? "bg-fuchsia-500/20 text-fuchsia-400"
                      : "bg-red-500/20 text-red-400"
                  }
                `}
              >
                {item.estado}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* PANEL EXTRA */}
      <div className="mt-12 bg-[#12131a] rounded-3xl p-8 border border-fuchsia-900">

        <div className="flex items-center gap-5 mb-7">
          <div className="bg-fuchsia-500/20 p-4 rounded-2xl">
            <HardDriveDownload size={30} className="text-fuchsia-400" />
          </div>

          <div>
            <h2 className="text-4xl font-black">
              Preservación archivística institucional
            </h2>

            <p className="text-gray-400 text-lg mt-2">
              Estrategias de conservación digital y disponibilidad documental.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Integridad documental
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Validación de autenticidad mediante controles archivísticos digitales.
            </p>
          </div>

          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-green-400">
              Disponibilidad institucional
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Acceso continuo y recuperación documental segura.
            </p>
          </div>

          <div className="bg-[#1a1c25] rounded-2xl p-7 hover:bg-[#20222c] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-fuchsia-400">
              Conservación digital
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Protección de documentos electrónicos a largo plazo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preservacion;