import { useState } from 'react'
import { FaFacebookF, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Accueil() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <main className="w-screen h-screen bg-white overflow-hidden antialiased subpixel-antialiased font-sans">

      {/* HEADER */}
      <header className="absolute top-0 left-0 w-310 px-12 py-6 flex justify-between items-center z-20">
        <div className="font-semibold text-sm tracking-wide">
          <span className="text-blue-600 mr-2">■</span>
          <span className="text-gray-500 font-normal"> Lucia RASOANIRINA</span>
          <span className="text-gray-500 font-normal"> / Developer</span>
        </div>

        <nav className="relative">
      {/* Version Desktop : Invisible sur <768px (md) */}
      <div className="hidden md:flex items-center gap-x-9 text-sm font-normal text-gray-700">
        <a className="hover:text-black transition-colors cursor-pointer">Curriculum Vitae</a>
        
        {/* Barre de séparation avec opacité légère */}
        <span className="text-gray-300 select-none">|</span>
        
        <a className="hover:text-black transition-colors cursor-pointer">Projects</a>
        
        <span className="text-gray-300 select-none">|</span>
        
        <a className="hover:text-black transition-colors cursor-pointer">Contact</a>
      </div>

      {/* Version Mobile : Hamburger visible uniquement sur <768px */}
      <div className="md:hidden">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {/* Icône dynamique */}
          <div className={`i-carbon-${isOpen ? 'close' : 'menu'} text-2xl`} />
          {/* Note : Si tu n'utilises pas l'icône UnoCSS preset-icons, utilise le SVG ci-dessous */}
          {!isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </button>

        {/* Menu vertical mobile */}
        {isOpen && (
          <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-100 shadow-xl rounded-xl py-4 flex flex-col gap-y-4 px-6 z-50 animate-fade-in animate-duration-200">
            <a className="text-gray-700 hover:text-black font-medium">Curriculum Vitae</a>
            <a className="text-gray-700 hover:text-black font-medium">Projets</a>
            <a className="text-gray-700 hover:text-black font-medium">Contact</a>
          </div>
        )}
      </div>
    </nav>
      </header>

      {/* SECTION PRINCIPALE */}
      <section className="relative w-full h-full flex items-center justify-center px-30">

        {/* Rectangle beige */}
        <div className="absolute left-0 top-[18%] w-[45%] h-[65%] bg-[#e3dcd2]/70 border-r border-gray-100 z-0" />

        <div className="relative z-10 max-w-6xl w-full flex flex-col md:flex-row items-center gap-20">

          {/* CARTE PROFIL */}
          <div className="relative w-[340px] bg-[#f4f1ed] shadow-[0_30px_60px_rgba(0,0,0,0.16)]">

            {/* Badge status */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">
                available_to_hire
              </span>
            </div>

            <div className="pt-16 pb-12 px-8 text-center">

              {/* Avatar */}
              <div className="relative w-36 h-36 mx-auto mb-8">
                <img
                  src="https://i.pravatar.cc/300"
                  alt="Lucia Rasoanirina"
                  className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
                />

                {/* Icône code */}
                <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-md shadow-lg">
                  <code className="text-xs font-bold">{'< />'}</code>
                </div>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                Lucia Rasoanirina
              </h2>

              <div className="w-12 h-[2px] bg-blue-600 mx-auto my-6"></div>

              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-gray-600">
                Fullstack_Developer Junior
              </p>
            </div>

            {/* Réseaux */}
            <div className="bg-white/80 backdrop-blur-sm py-4 flex justify-center gap-6 border-t text-sm">
      
            {/* Facebook */}
            <a
              href="https://www.facebook.com/Rasoanirina Mbolatiana Lucia"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              <FaFacebookF size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ton_nom_utilisateur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-700 transition"
            >
              <FaLinkedinIn size={18} />
            </a>

            {/* Email */}
            <a
              href="mailto:luciarasoanirina8@gmail.com"
              className="text-gray-600 hover:text-red-500 transition"
            >
              <FaEnvelope size={18} />
            </a>

          </div>

          </div>

          {/* TEXTE PRINCIPAL */}
          <div className="flex-1">

            <h1 className="text-[58px] sm:text-[74px] lg:text-[88px] font-extrabold leading-none tracking-tight mb-6 text-gray-900">
              Hello<span className="text-blue-600">.</span>
            </h1>

            <h3 className="text-xl font-semibold mb-10 text-gray-600 font-mono italic">
              // Who I am and what I do
            </h3>

            {/* BOUTONS UNIFIÉS */}
           <div className="flex gap-6 mb-10">
              <button className="
                w-48 py-3
                bg-blue-600 text-white
                font-bold text-sm uppercase tracking-wide
                border border-blue-600
                hover:bg-black hover:border-black
                transition-all duration-300
              ">
                Curriculum Vitae
              </button>

              <button className="
                w-48 py-3
                border border-black
                text-blue-300
                font-bold text-sm uppercase tracking-wide
                hover:bg-black hover:text-white
                transition-all duration-300
              ">
                Projects
              </button>
            </div>

            <div className="max-w-md border-l-2 border-gray-100 pl-6 text-gray-700 space-y-4">
              <p>
                Web developer passionate about creating modern high-performance interfaces.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
