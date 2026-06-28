import React from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, Award, CheckCircle } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Award,
      title: "Alta Gastronomía",
      desc: "Menús sofisticados y bocaditos exquisitos que deslumbran el paladar.",
    },
    {
      icon: Calendar,
      title: "Solución Integral",
      desc: "Coordinación completa: mozos, open bar, DJ, y seguridad profesional.",
    },
    {
      icon: Sparkles,
      title: "Atención Exclusiva",
      desc: "Diseñamos y personalizamos cada detalle para cumplir con tus expectativas.",
    },
  ];

  return (
    <section id="nosotros" className="relative py-24 bg-dark overflow-hidden">
      {/* Background radial soft light glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Column - occupying 7 cols on large screens */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-gold" />
                <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-bold">
                  NUESTRA HISTORIA
                </span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                La firma detrás de los mejores eventos en <span className="text-gold italic">Puerto Maldonado</span>
              </h2>
              
              <p className="font-sans text-base text-gray-300 leading-relaxed font-light">
                En <strong className="text-gold font-medium">HG CATERING</strong> nos especializamos en brindar soluciones integrales para eventos sociales y corporativos de alto nivel. Nuestro firme compromiso es ofrecer un servicio de alta calidad, cuidando meticulosamente cada detalle para que nuestros clientes y sus invitados disfruten de una experiencia verdaderamente excepcional y memorable.
              </p>

              <div className="h-[1px] w-full bg-gradient-to-r from-gold/30 via-gold/10 to-transparent my-8" />

              {/* Company Core Attributes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                {highlights.map((item, index) => (
                  <div key={index} className="space-y-2 group">
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-white group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Image Frame Column - occupying 5 cols on large screens */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none"
            >
              {/* Main Decorative Golden Borders */}
              <div className="absolute -inset-4 border border-gold/20 rounded-2xl pointer-events-none -translate-x-3 translate-y-3 z-0" />
              <div className="absolute -inset-4 border border-gold/10 rounded-2xl pointer-events-none translate-x-3 -translate-y-3 z-0" />

              {/* Main Image with luxury shadow */}
              <div className="relative z-10 overflow-hidden rounded-2xl border border-gold/30 shadow-2xl shadow-black/80 aspect-[4/5]">
                <img
                  src="/src/assets/images/catering_event_1782576561282.jpg"
                  alt="Elegant event celebration setup by HG Catering"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                
                {/* Floating Stamp badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-dark/85 backdrop-blur-md border border-gold/20 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-gold">HG CATERING</h4>
                    <p className="font-sans text-[10px] text-gray-400 tracking-wider">Compromiso & Calidad</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs text-gold">★</span>
                    <span className="text-xs text-gold">★</span>
                    <span className="text-xs text-gold">★</span>
                    <span className="text-xs text-gold">★</span>
                    <span className="text-xs text-gold">★</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
