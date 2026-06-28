import React from "react";
import { motion } from "motion/react";
import { MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import Logo from "./Logo";

export default function Hero() {
  const whatsappUrl = "https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20para%20eventos.";

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark pt-20"
    >
      {/* Background Image with Dark Vignette/Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/catering_hero_1782576504371.jpg"
          alt="Luxury event table setup in Puerto Maldonado"
          className="w-full h-full object-cover object-center scale-105 filter brightness-50 contrast-110"
          referrerPolicy="no-referrer"
        />
        {/* Radial and Linear Gradients to merge into solid black background */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-transparent to-dark/50" />
        {/* Subtle golden ambient glow overlay */}
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 lg:py-32">
        
        {/* Main Logo Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <Logo size={120} className="mx-auto hover:scale-105 transition-transform duration-500 block drop-shadow-[0_4px_24px_rgba(212,175,55,0.25)]" />
        </motion.div>

        {/* Tiny Premium Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/30 px-4 py-1.5 rounded-full mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span className="font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold text-gold-light">
            Experiencias Gastronómicas & Eventos de Lujo
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6"
        >
          Hacemos de cada evento una <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-gold via-gold-light to-gold-dark drop-shadow-sm italic">experiencia inolvidable</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-sm sm:text-base md:text-lg text-gray-300 max-w-3xl mx-auto font-light leading-relaxed tracking-wide mb-10"
        >
          Servicios profesionales de catering, mozos, open bar, DJ y seguridad de alta gama para celebraciones sociales, privadas y corporativas en <span className="text-gold font-medium">Puerto Maldonado</span>.
        </motion.p>

        {/* Interactive CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto px-4"
        >
          {/* Main Solicitar Cotización Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-cta-cotizacion"
            className="flex items-center justify-center space-x-3 w-full sm:w-auto bg-gradient-to-r from-gold-dark via-gold to-gold-light text-dark font-sans text-sm uppercase tracking-widest font-bold px-8 py-4 rounded-full shadow-xl shadow-gold/15 hover:shadow-gold/30 transition-all duration-300 hover:scale-[1.04] focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <MessageCircle className="w-5 h-5 fill-dark" />
            <span>Solicitar Cotización</span>
          </a>

          {/* Secondary WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-cta-whatsapp"
            className="flex items-center justify-center space-x-2 w-full sm:w-auto bg-dark-light/80 hover:bg-dark-light border border-gold/30 hover:border-gold/60 text-white font-sans text-sm uppercase tracking-widest font-medium px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.04] focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <span>Contactar por WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </a>
        </motion.div>
      </div>

      {/* Decorative Elegant Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none">
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-gray-400 mb-2">
          Descubre más
        </span>
        <div className="w-5 h-10 border border-gold/40 rounded-full flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 14, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-gold rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
