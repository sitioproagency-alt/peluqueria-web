"use client"; // Necesario para usar useState, useEffect en Next.js App Router
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleEnter = () => {
    window.location.href = "https://boutique-de-belleza-mgi-043c976d.base44.app";
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFF8F3] via-[#F5E6E8] to-[#F7F1E8]">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#D4AF6A]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#D4A5A5]"
        />
      </div>

      {/* Floating Sparkles */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 text-[#D4AF6A]"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-2/3 right-1/3 text-[#D4AF6A]"
      >
        <Sparkles className="w-4 h-4" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -25, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 text-[#D4AF6A]"
      >
        <Sparkles className="w-5 h-5" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center max-w-2xl"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-wider text-[#8B6B5C]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              MG&I
            </h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 1 }}
              className="h-px bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent mt-2"
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl text-[#A89080] mb-4 font-light tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Boutique de Belleza
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-sm md:text-base text-[#B8A199] mb-12 font-light tracking-widest uppercase"
          >
            Sevilla
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-base md:text-lg text-[#9D8B82] mb-12 leading-relaxed max-w-md mx-auto font-light"
          >
            Un espacio donde la elegancia se encuentra con el cuidado personal. Descubre nuestra experiencia exclusiva en belleza y bienestar.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <button
              onClick={handleEnter}
              className="px-10 py-6 bg-gradient-to-r from-[#D4AF6A] to-[#C9A869] hover:from-[#C9A869] hover:to-[#B89759] text-white text-base md:text-lg font-light tracking-wider rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
            >
              Entrar al Salón <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-16 text-xs text-[#C4B5AE] tracking-widest uppercase font-light"
          >
            Belleza • Elegancia • Exclusividad
          </motion.p>
        </motion.div>
      </div>

      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-radial from-[#F5E6E8]/20 to-transparent blur-3xl" />
      </div>
    </div>
  );
}
