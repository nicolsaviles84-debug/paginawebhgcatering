import React from "react";
import { motion } from "motion/react";
import { MessageCircle, Sparkles, ShieldCheck, HelpCircle } from "lucide-react";

export default function CTA() {
  const whatsappUrl = "https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20para%20eventos.";

  return (
    <section className="relative py-24 bg-dark overflow-hidden">
      {/* Container holding the Golden Box */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-gold-light via-gold to-gold-dark rounded-3xl p-8 sm:p-12 md:p-16 text-dark text-center overflow-hidden shadow-2xl shadow-gold/10 border border-gold-light/25 group"
        >
          {/* Subtle luxurious background textures inside gold card */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25)_0%,transparent_60%)] opacity-80 pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-[60px] pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-gold-dark/40 blur-[60px] pointer-events-none" />

          {/* Star ornaments */}
          <div className="absolute top-6 left-6 text-dark/30 group-hover:scale-110 transition-transform duration-500">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="absolute bottom-6 right-6 text-dark/30 group-hover:scale-110 transition-transform duration-500">
            <Sparkles className="w-8 h-8" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            
            {/* Tiny ribbon */}
            <div className="inline-flex items-center space-x-2 bg-dark/10 border border-dark/15 px-4 py-1 rounded-full mb-2">
              <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-dark/80">
                Pide tu Presupuesto Gratis
              </span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-dark leading-tight">
              ¿Estás organizando un evento?
            </h2>

            {/* Subtitle */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-dark/90 font-light leading-relaxed max-w-2xl mx-auto">
              Solicita una cotización sin compromiso y permite que <strong className="font-bold">HG CATERING</strong> se encargue de cada detalle para que tú solo te dediques a disfrutar.
            </p>

            {/* Separator line */}
            <div className="w-16 h-[1px] bg-dark/20 mx-auto my-6" />

            {/* Conversional Big CTA Button */}
            <div className="pt-2">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="cta-bottom-whatsapp"
                className="inline-flex items-center space-x-3 bg-dark hover:bg-black text-white hover:text-gold font-sans text-xs sm:text-sm uppercase tracking-[0.2em] font-bold px-10 py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-[1.04] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark"
                whileTap={{ scale: 0.96 }}
              >
                <MessageCircle className="w-5 h-5 fill-white text-dark hover:text-gold transition-colors" />
                <span>Solicitar Cotización por WhatsApp</span>
              </motion.a>
            </div>

            {/* Trust points */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-dark/70 text-[10px] uppercase tracking-widest font-sans font-bold pt-6">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-dark/80" />
                <span>Atención Segura</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-dark/80" />
                <span>Precios Justos</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-dark/80" />
                <span>Asesoría 100% Gratis</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
