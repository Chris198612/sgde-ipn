import { useState } from "react";

import {
  FaUniversity,
  FaUser,
  FaLock,
  FaShieldAlt,
} from "react-icons/fa";

import { usuarios } from "../data/usuarios";

function Login({ setAutenticado }) {

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = () => {

    const usuarioValido = usuarios.find(
      (u) =>
        u.usuario === usuario &&
        u.password === password
    );

    if (usuarioValido) {

      setAutenticado(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } else {

      setError("Credenciales institucionales incorrectas.");

    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative px-6">

      {/* Fondo cinematográfico */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/30 via-black to-cyan-950/20"></div>

      {/* Glow superior */}
      <div className="absolute top-[-180px] left-[-180px] w-[500px] h-[500px] bg-fuchsia-700/20 rounded-full blur-[140px]"></div>

      {/* Glow inferior */}
      <div className="absolute bottom-[-200px] right-[-150px] w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[140px]"></div>

      {/* Línea decorativa */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-fuchsia-500/60 to-transparent"></div>

      {/* Card principal */}
      <div className="relative z-10 bg-[#0b1020]/85 backdrop-blur-2xl border border-[#2a2d45] w-full max-w-2xl rounded-[42px] px-14 py-16 shadow-[0_0_80px_rgba(217,70,239,0.12)]">

        {/* Encabezado */}
        <div className="text-center mb-12">

          {/* Logo */}
          <div className="flex justify-center mb-8">

            <div className="relative">

              <div className="absolute inset-0 bg-fuchsia-600 blur-3xl opacity-30 rounded-full"></div>

              <div className="relative bg-gradient-to-b from-fuchsia-500 to-fuchsia-700 p-7 rounded-[30px] shadow-2xl shadow-fuchsia-900/40 border border-fuchsia-400/20">

                <FaUniversity className="text-6xl text-white" />

              </div>

            </div>

          </div>

          {/* Título */}
          <h1 className="text-6xl md:text-7xl font-black tracking-wide text-fuchsia-500 mb-5">
            SGDE-IPN
          </h1>

          {/* Línea */}
          <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent mx-auto mb-6"></div>

          {/* Subtítulo */}
          <p className="text-gray-300 text-xl font-medium mb-2">
            Sistema de Gestión de Documentos Electrónicos
          </p>

          <p className="text-gray-500 text-sm tracking-[0.25em] uppercase">
            Instituto Politécnico Nacional
          </p>

        </div>

        {/* Formulario */}
        <div className="space-y-8">

          {/* Usuario */}
          <div>

            <label className="block mb-3 text-gray-300 font-medium">
              Usuario institucional
            </label>

            <div className="relative">

              <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-fuchsia-500 text-lg" />

              <input
                type="text"
                placeholder="Ingrese usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                className="w-full bg-[#151726]/90 border border-[#2f324d] rounded-2xl py-5 px-14 outline-none text-white placeholder-gray-500 focus:border-fuchsia-500 focus:shadow-[0_0_20px_rgba(217,70,239,0.25)] transition duration-300"
              />

            </div>
          </div>

          {/* Contraseña */}
          <div>

            <label className="block mb-3 text-gray-300 font-medium">
              Contraseña
            </label>

            <div className="relative">

              <FaLock className="absolute left-5 top-1/2 -translate-y-1/2 text-fuchsia-500 text-lg" />

              <input
                type="password"
                placeholder="Ingrese contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#151726]/90 border border-[#2f324d] rounded-2xl py-5 px-14 outline-none text-white placeholder-gray-500 focus:border-fuchsia-500 focus:shadow-[0_0_20px_rgba(217,70,239,0.25)] transition duration-300"
              />

            </div>
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="mt-8 bg-red-500/10 border border-red-500/40 text-red-400 rounded-2xl py-4 px-5 text-center backdrop-blur-md">
            {error}
          </div>
        )}

        {/* Botón */}
        <button
          onClick={iniciarSesion}
          className="group mt-10 w-full bg-gradient-to-r from-fuchsia-700 via-fuchsia-600 to-fuchsia-500 py-5 rounded-2xl text-xl font-bold hover:scale-[1.02] transition duration-300 shadow-[0_0_35px_rgba(217,70,239,0.35)] border border-fuchsia-400/20"
        >

          <div className="flex items-center justify-center gap-3">

            <FaShieldAlt className="group-hover:rotate-12 transition duration-300" />

            <span>
              Acceder al sistema
            </span>

          </div>

        </button>

        {/* Footer institucional */}
        <div className="mt-12 pt-8 border-t border-[#23263d] text-center">

          <p className="text-gray-500 text-sm tracking-widest uppercase mb-2">
            Plataforma archivística institucional
          </p>

          <p className="text-fuchsia-500 font-bold text-lg">
            SGDE-IPN
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;