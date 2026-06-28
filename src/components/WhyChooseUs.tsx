import React from "react";
import { motion } from "motion/react";
import { Check, ShieldCheck, Sparkles, Clock, HeartHandshake, Smile, Briefcase } from "lucide-react";

export default function WhyChooseUs() {
  const advantages = [
    {
      title: "Atención personalizada",
      desc: "Diseñamos cada aspecto de tu evento a la medida de tus deseos y presupuesto, asegurando una experiencia única.",
      icon: HeartHandshake,
    },
    {
      title: "Personal capacitado",
      desc: "Mozos, cocineros, DJs y guardias con rigurosa preparación y excelente trato de etiqueta para atender con pulcritud.",
      icon: ShieldCheck,
    },
    {
      title: "Servicios integrales para eventos",
      desc: "Cubrimos todos los frentes esenciales de tu fiesta (catering, barras, música, resguardo), evitando que debas lidiar con múltiples proveedores.",
      icon: Briefcase,
    },
    {
      title: "Puntualidad y profesionalismo",
      desc: "Respetamos estrictamente los cronogramas pactados y montamos cada servicio con antelación, garantizando cero imprevistos.",
      icon: Clock,
    },
    {
      title: "Experiencia y compromiso",
      desc: "Años organizando celebraciones memorables en Puerto Maldonado con pasión, seriedad y una sólida reputación.",
      icon: Sparkles,
    },
    {
      title: "Excelente atención al cliente",
      desc: "Soporte comercial constante desde la cotización inicial hasta el fin del evento. Tu tranquilidad es nuestro principal pilar.",
      icon: Smile,
    },
  ];

  return (
    <section id="beneficios" className="relative py-24 bg-dark-light overflow-hidden">
      {/* Decorative Golden Ornaments */}
      <div className="absolute top-1/4 right-10 w-[200px] h-[200px] bg-gold/5 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[200px] h-[200px] bg-gold/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Layout: Text + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-bold">
                NUESTRO VALOR
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
              ¿Por qué elegir <span className="text-gold italic">HG Catering</span>?
            </h2>
            
            <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              Nos distinguimos por fusionar sofisticación, organización meticulosa y calidez humana. Cada evento es planificado y ejecutado bajo los más altos estándares hoteleros y de alta gama.
            </p>

            <div className="pt-6 border-t border-gold/15">
              <div className="flex items-center space-x-4">
                <div className="text-3xl font-serif font-bold text-gold">100%</div>
                <div className="font-sans text-xs uppercase tracking-wider text-gray-400">
                  De clientes satisfechos <br />y eventos exitosos
                </div>
              </div>
            </div>
          </div>

          {/* Right Cards Column */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {advantages.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative bg-dark border border-gold/10 p-6 rounded-2xl hover:border-gold/30 hover:shadow-lg transition-all duration-300"
                  >
                    {/* Check badge */}
                    <div className="flex items-start space-x-4">
                      
                      {/* Gold Check Circle */}
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold transition-colors duration-300">
                        <IconComponent className="w-5 h-5 text-gold" />
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h3 className="font-serif text-lg font-medium text-white group-hover:text-gold transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                          {item.desc}
                        </p>
                      </div>

                    </div>

                    {/* Left Accent line on hover */}
                    <div className="absolute top-6 bottom-6 left-0 w-[2px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
