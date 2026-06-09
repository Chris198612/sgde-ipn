import {
  Archive,
  ShieldCheck,
  Database,
  Clock3,
} from "lucide-react";

function CADIDO() {

  const series = [

    {
      codigo: "1S.1",
      serie: "Expedientes estudiantiles",
      valor: "Administrativo / Legal",
      at: 5,
      ac: 10,
      total: "15 años",
      disposicion: "Transferencia secundaria",
      color: "bg-fuchsia-600/20 text-fuchsia-400",
    },

    {
      codigo: "2S.1",
      serie: "Planeación institucional",
      valor: "Administrativo",
      at: 3,
      ac: 6,
      total: "9 años",
      disposicion: "Baja documental",
      color: "bg-cyan-600/20 text-cyan-400",
    },

    {
      codigo: "3S.1",
      serie: "Proyectos de investigación científica",
      valor: "Administrativo",
      at: 5,
      ac: 10,
      total: "15 años",
      disposicion: "Transferencia secundaria",
      color: "bg-emerald-600/20 text-emerald-400",
    },
  ];

  return (

    <div className="min-h-screen bg-black text-white p-10">

      {/* HEADER */}

      <div className="text-center mb-14">

        <h1
          className="
            text-7xl
            font-black
            uppercase
            tracking-wide
            leading-tight
            mb-5
          "
        >
          CATÁLOGO DE
          <br />
          DISPOSICIÓN DOCUMENTAL
        </h1>

        <p
          className="
            text-2xl
            text-gray-300
            max-w-5xl
            mx-auto
            leading-relaxed
          "
        >
          Control archivístico del ciclo de vida documental institucional.
        </p>
      </div>

      {/* PANEL SUPERIOR */}

      <div
        className="
          bg-gradient-to-br
          from-[#0d1025]
          to-[#060816]
          border border-fuchsia-900
          rounded-3xl
          p-10
          mb-12
          shadow-2xl
        "
      >

        <div className="flex items-center gap-6 mb-10">

          <div className="bg-red-500/20 p-5 rounded-2xl">
            <Archive className="text-red-400" size={44} />
          </div>

          <div>

            <h2 className="text-5xl font-black mb-3">
              Instrumento de disposición documental
            </h2>

            <p className="text-gray-400 text-xl max-w-5xl leading-relaxed">
              El CADIDO permite establecer plazos de conservación,
              valores documentales y disposición final de las series
              documentales institucionales.
            </p>

          </div>
        </div>

        {/* MÉTRICAS */}

        <div className="grid grid-cols-4 gap-7">

          <div
            className="
              bg-black/40
              rounded-2xl
              p-6
              border border-white/5
            "
          >
            <p className="text-gray-400 mb-3 text-base">
              Controlados en serie
            </p>

            <h3 className="text-6xl font-black">
              13
            </h3>
          </div>

          <div
            className="
              bg-black/40
              rounded-2xl
              p-6
              border border-white/5
            "
          >
            <p className="text-gray-400 mb-3 text-base">
              Conservación activa
            </p>

            <h3 className="text-6xl font-black text-cyan-400">
              92%
            </h3>
          </div>

          <div
            className="
              bg-black/40
              rounded-2xl
              p-6
              border border-white/5
            "
          >
            <p className="text-gray-400 mb-3 text-base">
              Integridad documental
            </p>

            <h3 className="text-6xl font-black text-emerald-400">
              Óptima
            </h3>
          </div>

          <div
            className="
              bg-black/40
              rounded-2xl
              p-6
              border border-white/5
            "
          >
            <p className="text-gray-400 mb-3 text-base">
              Estado archivístico
            </p>

            <h3 className="text-6xl font-black text-fuchsia-400">
              Vigente
            </h3>
          </div>
        </div>
      </div>

      {/* TABLA */}

      <div
        className="
          bg-[#0b1020]
          border border-gray-800
          rounded-3xl
          overflow-hidden
          shadow-2xl
          mb-12
        "
      >

        <table className="w-full">

          <thead className="bg-white/5 text-gray-200">

            <tr>

              <th className="text-left p-6 text-lg">
                Código
              </th>

              <th className="text-left p-6 text-lg">
                Serie documental
              </th>

              <th className="text-left p-6 text-lg">
                Valor documental
              </th>

              <th className="text-center p-6 text-lg">
                Archivo de Trámite
              </th>

              <th className="text-center p-6 text-lg">
                Archivo de Concentración
              </th>

              <th className="text-center p-6 text-lg">
                Total
              </th>

              <th className="text-center p-6 text-lg">
                Disposición
              </th>

            </tr>
          </thead>

          <tbody>

            {series.map((item, index) => (

              <tr
                key={index}
                className="
                  border-t border-gray-800
                  hover:bg-white/[0.03]
                  transition-all
                  duration-300
                "
              >

                <td className="p-6 font-black text-3xl">
                  {item.codigo}
                </td>

                <td className="p-6 font-bold text-2xl">
                  {item.serie}
                </td>

                <td className="p-6">

                  <span
className={`
  inline-flex
  items-center
  whitespace-nowrap
  px-3 py-1.5
  rounded-full
  text-xs font-bold
  ${item.color}
`}
                  >
                    {item.valor}
                  </span>

                </td>

                <td className="text-center p-6 text-2xl font-black">
                  {item.at}
                </td>

                <td className="text-center p-6 text-2xl font-black">
                  {item.ac}
                </td>

                <td className="text-center p-6 text-2xl font-black">
                  {item.total}
                </td>

                <td className="text-center p-6">

                  <span
className="
  inline-flex
  items-center
  whitespace-nowrap
  bg-white/10
  px-3 py-1.5
  rounded-xl
  text-xs
  font-semibold
"
                  >
                    {item.disposicion}
                  </span>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* TARJETAS */}

      <div className="grid grid-cols-3 gap-7">

        <div
          className="
            bg-[#0b1020]
            border border-gray-800
            rounded-3xl
            p-8
            hover:border-cyan-500/40
            transition-all
            duration-300
          "
        >

          <div className="flex items-center gap-5 mb-4">

            <div className="bg-cyan-500/20 p-4 rounded-2xl">
              <Clock3 className="text-cyan-400" size={36} />
            </div>

            <div>

              <h3 className="text-3xl font-black">
                Conservación documental
              </h3>

              <p className="text-gray-400 mt-1">
                Vigencia y permanencia institucional.
              </p>

            </div>
          </div>
        </div>

        <div
          className="
            bg-[#0b1020]
            border border-gray-800
            rounded-3xl
            p-8
            hover:border-fuchsia-500/40
            transition-all
            duration-300
          "
        >

          <div className="flex items-center gap-5 mb-4">

            <div className="bg-fuchsia-500/20 p-4 rounded-2xl">
              <ShieldCheck className="text-fuchsia-400" size={36} />
            </div>

            <div>

              <h3 className="text-3xl font-black">
                Seguridad archivística
              </h3>

              <p className="text-gray-400 mt-1">
                Integridad y autenticidad documental.
              </p>

            </div>
          </div>
        </div>

        <div
          className="
            bg-[#0b1020]
            border border-gray-800
            rounded-3xl
            p-8
            hover:border-emerald-500/40
            transition-all
            duration-300
          "
        >

          <div className="flex items-center gap-5 mb-4">

            <div className="bg-emerald-500/20 p-4 rounded-2xl">
              <Database className="text-emerald-400" size={36} />
            </div>

            <div>

              <h3 className="text-3xl font-black">
                Disposición final
              </h3>

              <p className="text-gray-400 mt-1">
                Destino archivístico institucional.
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CADIDO;