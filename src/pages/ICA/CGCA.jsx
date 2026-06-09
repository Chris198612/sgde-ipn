import {
  FolderTree,
  BookOpen,
  FileText,
  GraduationCap,
  Briefcase,
  Microscope,
} from "lucide-react";

function CGCA() {

  const secciones = [

    {
      codigo: "1S",
      titulo: "Gestión Académica",
      icono: <GraduationCap size={24} />,
      color: "from-pink-600 to-fuchsia-500",

      series: [
        "Expedientes estudiantiles",
        "Evaluaciones académicas",
        "Titulación y certificación",
        "Movilidad académica",
        "Programas educativos digitales",
      ],
    },

    {
      codigo: "2S",
      titulo: "Gestión Administrativa",
      icono: <Briefcase size={24} />,
      color: "from-cyan-500 to-sky-500",

      series: [
        "Planeación institucional",
        "Desarrollo de programas institucionales",
        "Evaluación y seguimiento institucional",
        "Evaluación de programas institucionales",
        "Convenios y vinculación institucional",
      ],
    },

    {
      codigo: "3S",
      titulo: "Investigación Científica y Desarrollo Tecnológico",
      icono: <Microscope size={24} />,
      color: "from-emerald-500 to-green-500",

      series: [
        "Proyectos de investigación científica",
        "Publicaciones académicas y científicas",
        "Desarrollo e innovación tecnológica",
        "Difusión y divulgación científica",
        "Vinculación científica y tecnológica",
      ],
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
          CUADRO GENERAL DE
          <br />
          CLASIFICACIÓN ARCHIVÍSTICA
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
          Organización jerárquica institucional de series documentales.
        </p>
      </div>

      {/* TARJETA PRINCIPAL */}

      <div
        className="
          bg-[#0b1020]
          border border-fuchsia-900/40
          rounded-3xl
          p-10
          shadow-2xl
          mb-12
        "
      >

        <div className="flex items-center gap-5 mb-6">

          <div
            className="
              bg-fuchsia-600/20
              p-5
              rounded-2xl
              text-fuchsia-400
            "
          >
            <FolderTree size={40} />
          </div>

          <div>

            <h2 className="text-4xl font-black">
              Instrumento Archivístico Institucional
            </h2>

            <p className="text-gray-400 mt-2 text-lg">
              Clasificación documental basada en funciones sustantivas del IPN.
            </p>

          </div>
        </div>

        <div className="grid grid-cols-3 gap-7 mt-10">

          <div
            className="
              bg-black/40
              rounded-2xl
              p-7
              border border-white/5
            "
          >
            <p className="text-gray-400 text-base">
              Fondo documental
            </p>

            <h3 className="text-3xl font-black mt-3">
              Instituto Politécnico Nacional
            </h3>
          </div>

          <div
            className="
              bg-black/40
              rounded-2xl
              p-7
              border border-white/5
            "
          >
            <p className="text-gray-400 text-base">
              Instrumento
            </p>

            <h3 className="text-3xl font-black mt-3">
              CGCA
            </h3>
          </div>

          <div
            className="
              bg-black/40
              rounded-2xl
              p-7
              border border-white/5
            "
          >
            <p className="text-gray-400 text-base">
              Series sustantivas
            </p>

            <h3 className="text-3xl font-black mt-3">
              15 registradas
            </h3>
          </div>
        </div>
      </div>

      {/* SECCIONES */}

      <div className="space-y-10">

        {secciones.map((seccion, index) => (

          <div
            key={index}
            className="
              bg-[#0b1020]
              rounded-3xl
              border border-white/5
              overflow-hidden
              hover:shadow-2xl
              hover:shadow-fuchsia-950/20
              transition-all
              duration-300
            "
          >

            {/* HEADER */}

            <div
              className={`bg-gradient-to-r ${seccion.color} p-[1px]`}
            >

              <div
                className="
                  bg-[#0f172a]
                  px-9
                  py-7
                  flex items-center justify-between
                "
              >

                <div className="flex items-center gap-5">

                  <div className="bg-black/30 p-4 rounded-2xl">
                    {seccion.icono}
                  </div>

                  <div>

                    <p className="text-gray-400 text-base">
                      Código documental
                    </p>

                    <h2 className="text-4xl font-black">
                      {seccion.codigo}
                    </h2>

                  </div>
                </div>

                <div className="text-right">

                  <p className="text-gray-400 text-base">
                    Sección documental
                  </p>

                  <h3 className="text-3xl font-black max-w-xl">
                    {seccion.titulo}
                  </h3>

                </div>
              </div>
            </div>

            {/* SERIES */}

            <div className="p-8 grid grid-cols-2 gap-6">

              {seccion.series.map((serie, i) => (

                <div
                  key={i}
                  className="
                    bg-black/30
                    border border-white/5
                    rounded-2xl
                    p-6
                    flex items-center gap-5
                    hover:border-fuchsia-600/40
                    hover:bg-[#10182f]
                    transition-all
                    duration-300
                  "
                >

                  <div
                    className="
                      bg-fuchsia-600/20
                      text-fuchsia-400
                      p-4
                      rounded-xl
                    "
                  >
                    <BookOpen size={22} />
                  </div>

                  <div>

                    <p className="text-gray-500 text-base">
                      Serie documental
                    </p>

                    <h4 className="font-bold text-2xl">
                      {serie}
                    </h4>

                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}

      <div
        className="
          mt-12
          bg-[#0b1020]
          rounded-3xl
          p-8
          border border-white/5
        "
      >

        <div className="flex items-center gap-5">

          <div
            className="
              bg-cyan-500/20
              text-cyan-400
              p-5
              rounded-2xl
            "
          >
            <FileText size={30} />
          </div>

          <div>

            <h3 className="text-3xl font-black">
              Clasificación archivística normalizada
            </h3>

            <p className="text-gray-400 mt-2 text-lg leading-relaxed">
              El sistema integra organización documental jerárquica
              para garantizar recuperación, control y administración archivística.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CGCA;