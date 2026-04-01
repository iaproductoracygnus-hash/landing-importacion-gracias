export default function Home() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "#222222" }}>
      {/* === TOP BANNER === */}
      <section
        className="w-full py-3 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #5bb8f5 0%, #2d8cf0 50%, #4fc3f7 100%)",
        }}
      >
        <h2 className="text-white font-extrabold text-lg md:text-xl uppercase tracking-wide">
          IMPORTANTE
        </h2>
        {/* Progress Bar */}
        <div className="mx-auto mt-2 max-w-[520px] w-full">
          <div
            className="relative w-full h-7 rounded-full overflow-hidden flex"
            style={{ backgroundColor: "#0d1b2a" }}
          >
            {/* Filled portion — no rounding on right, container handles left via overflow */}
            <div
              className="h-full flex items-center justify-end pr-3 rounded-l-full"
              style={{
                width: "80%",
                background: "linear-gradient(90deg, #0d1b2a 0%, #1a3a5c 100%)",
              }}
            >
              <span className="text-white font-bold text-sm">80%</span>
            </div>
            {/* Unfilled portion — seamlessly adjacent, right side rounded by container */}
            <div
              className="h-full flex-1"
              style={{
                background: "linear-gradient(90deg, #c0c0c0 0%, #ffffff 100%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* === MAIN CONTENT AREA === */}
      <section
        className="flex-1 flex flex-col items-center justify-start px-4 py-12 md:py-16 text-center"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(80, 50, 20, 0.15) 0%, transparent 60%), #222222",
        }}
      >
        {/* Main Heading */}
        <h1
          className="font-extrabold italic text-3xl md:text-5xl lg:text-[52px] leading-tight mb-4"
          style={{ color: "#2d8cf0" }}
        >
          &iexcl;FALTA SOLO 1 PASO M&Aacute;S!
        </h1>

        {/* Subheading */}
        <h2 className="font-bold text-lg md:text-2xl text-white mb-4">
          &Uacute;nete al grupo oficial de WhatsApp del evento
        </h2>

        {/* Description */}
        <p
          className="text-base md:text-lg max-w-xl mb-10"
          style={{ color: "rgba(255, 255, 255, 0.7)" }}
        >
          Ah&iacute; recibir&aacute;s el enlace de cada clase, materiales y sorteos
          especiales.
        </p>

        {/* Green CTA Button */}
        <a
          href="https://taap.it/GRP-plan-tpir"
          target="_blank"
          rel="noopener noreferrer"
          className="animate-pulse-cta inline-block rounded-full px-10 md:px-16 py-4 md:py-5 text-white font-extrabold text-base md:text-lg uppercase tracking-wide shadow-lg transition-shadow hover:shadow-xl"
          style={{
            background: "linear-gradient(180deg, #7cc643 0%, #5ea832 100%)",
            boxShadow: "0 6px 20px rgba(92, 168, 50, 0.4)",
          }}
        >
          &iexcl;ENTRAR EN EL GRUPO DE WHATSAPP!
        </a>

        {/* Spacer */}
        <div className="my-10 md:my-14" />

        {/* Divider */}
        <div
          className="w-full max-w-lg h-px"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
        />

        {/* Support Text */}
        <p
          className="mt-8 md:mt-10 text-base md:text-lg max-w-lg"
          style={{ color: "rgba(255, 255, 255, 0.7)" }}
        >
          Si no logras acceder al grupo, escr&iacute;bele a nuestro equipo de
          soporte&hellip;
        </p>

        {/* Outlined Help Button */}
        <a
          href="https://hi.switchy.io/soporte-plan-tpir"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full px-12 md:px-16 py-4 font-bold text-base md:text-lg uppercase tracking-wide transition-colors hover:bg-white/5"
          style={{
            color: "#2d8cf0",
            border: "2px solid #2d8cf0",
          }}
        >
          NECESITO AYUDA
        </a>

        {/* Bottom spacer */}
        <div className="flex-1 min-h-[80px] md:min-h-[120px]" />
      </section>

      {/* === FOOTER === */}
      <footer
        className="w-full py-8 px-4 text-center"
        style={{ backgroundColor: "#222222" }}
      >
        <p className="font-bold text-sm md:text-base text-white mb-2">
          Copyright &copy; 2026 Daniel Bonilla | Todos los derechos reservados
        </p>
        <p
          className="text-xs md:text-sm max-w-lg mx-auto"
          style={{ color: "rgba(255, 255, 255, 0.55)" }}
        >
          Este sitio no forma parte ni est&aacute; respaldado por Meta. Facebook es una
          marca comercial de Meta Platforms, Inc
        </p>
      </footer>
    </main>
  );
}
