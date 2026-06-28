import React from "react";
import { motion } from "motion/react";
import {
  Users,
  GlassWater,
  Shield,
  Sparkles,
  Gift,
  Cookie,
  Music,
  ChefHat,
  ArrowUpRight
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      id: "mozo",
      title: "Mozo Profesional",
      desc: "Personal de atención altamente calificado, con impecable uniforme de etiqueta, etiqueta de mesa rigurosa y excelente trato para banquetes y celebraciones exclusivas.",
      icon: Users,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Mozo Profesional para eventos."
    },
    {
      id: "bar",
      title: "Servicios de Bar",
      desc: "Diseño y operación de barras sofisticadas de cócteles y licores para bodas, aniversarios y fiestas de alta gama, con bartenders de primer nivel.",
      icon: GlassWater,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Bar para eventos."
    },
    {
      id: "seguridad",
      title: "Seguridad para Eventos",
      desc: "Personal de resguardo y control calificado, garantizando absoluta privacidad, seguridad de los asistentes y orden de principio a fin en su celebración.",
      icon: Shield,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Seguridad para Eventos."
    }
  ];

  const additionalServices = [
    {
      id: "open-bar",
      title: "Open Bar Premium",
      desc: "Barra libre con una fina selección de destilados y licores importados, cócteles de autor y bebidas exóticas diseñadas para sorprender a sus invitados.",
      icon: Sparkles,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Open Bar Premium."
    },
    {
      id: "paquetes-hg",
      title: "Paquetes HG",
      desc: "Propuestas integrales de organización que fusionan catering, montaje, decoración luxury, música y logística general bajo la firma exclusiva de HG.",
      icon: Gift,
      whatsappMsg: "Hola, me gustaría solicitar información sobre los Paquetes HG de organización integral."
    },
    {
      id: "bocaditos",
      title: "Bocaditos Exquisitos",
      desc: "Estaciones con canapés finos, entremeses gourmet salados y dulces creados meticulosamente para deleitar la vista y el paladar en la recepción.",
      icon: Cookie,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Bocaditos para eventos."
    },
    {
      id: "dj",
      title: "DJ Profesional",
      desc: "Animación de alta gama, iluminación inteligente y sistemas de sonido profesional de última generación adaptados al ritmo y concepto de su fiesta.",
      icon: Music,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de DJ Profesional para eventos."
    },
    {
      id: "comida",
      title: "Servicio de Comida",
      desc: "Buffets temáticos lujosos, cenas servidas de tres tiempos y alta cocina preparada en el lugar por cocineros expertos especializados en eventos.",
      icon: ChefHat,
      whatsappMsg: "Hola, me gustaría solicitar información sobre su servicio de Comida y buffet gourmet."
    }
  ];

  return (
    <section id="servicios" className="relative py-24 bg-dark-light overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-[1px] bg-gold" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-bold">
              PROPUESTAS EXCLUSIVAS
            </span>
            <div className="w-6 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Nuestros <span className="text-gold italic">Servicios de Élite</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            Organizamos y atendemos su evento con maestría profesional, ofreciéndole servicios de catering de lujo y personal impecable en Puerto Maldonado.
          </p>
        </div>

        {/* SECTION 1: SERVICIOS PRINCIPALES */}
        <div className="space-y-10 mb-20">
          <div className="flex items-center space-x-4 border-b border-gold/15 pb-4">
            <span className="text-gold font-serif text-2xl font-semibold">01</span>
            <h3 className="font-sans text-xs tracking-[0.25em] uppercase font-bold text-white">
              Servicios Principales
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mainServices.map((service, index) => {
              const IconComponent = service.icon;
              const waLink = `https://wa.me/51936188799?text=${encodeURIComponent(service.whatsappMsg)}`;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative bg-dark border border-gold/10 rounded-2xl p-8 hover:border-gold/45 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="absolute -top-px -left-px w-20 h-20 bg-gradient-to-br from-gold/15 to-transparent rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    {/* Icon wrapper */}
                    <div className="relative w-14 h-14 rounded-2xl bg-dark-light border border-gold/15 flex items-center justify-center mb-6 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-gold group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 rounded-2xl bg-gold/10 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
                    </div>

                    {/* Title */}
                    <h4 className="font-serif text-2xl font-medium text-white group-hover:text-gold transition-colors duration-300 mb-3">
                      {service.title}
                    </h4>

                    {/* Description */}
                    <p className="font-sans text-sm text-gray-400 leading-relaxed font-light mb-8 group-hover:text-gray-300 transition-colors duration-300">
                      {service.desc}
                    </p>
                  </div>

                  {/* Individual CTA link to WhatsApp */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-widest text-gold hover:text-white transition-colors duration-300 focus:outline-none"
                    id={`service-cta-${service.id}`}
                  >
                    <span className="font-semibold">Consultar Servicio</span>
                    <ArrowUpRight className="w-4 h-4 text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: SERVICIOS ADICIONALES */}
        <div className="space-y-10">
          <div className="flex items-center space-x-4 border-b border-gold/15 pb-4">
            <span className="text-gold font-serif text-2xl font-semibold">02</span>
            <h3 className="font-sans text-xs tracking-[0.25em] uppercase font-bold text-white">
              Servicios Adicionales
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => {
              const IconComponent = service.icon;
              const waLink = `https://wa.me/51936188799?text=${encodeURIComponent(service.whatsappMsg)}`;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative bg-dark border border-gold/10 rounded-2xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="absolute -top-px -left-px w-20 h-20 bg-gradient-to-br from-gold/10 to-transparent rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    {/* Icon wrapper */}
                    <div className="relative w-12 h-12 rounded-xl bg-dark-light border border-gold/15 flex items-center justify-center mb-6 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                      <IconComponent className="w-5 h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    {/* Title */}
                    <h4 className="font-serif text-xl font-medium text-white group-hover:text-gold transition-colors duration-300 mb-3">
                      {service.title}
                    </h4>

                    {/* Description */}
                    <p className="font-sans text-xs text-gray-400 leading-relaxed font-light mb-8 group-hover:text-gray-300 transition-colors duration-300">
                      {service.desc}
                    </p>
                  </div>

                  {/* Individual CTA link to WhatsApp */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-widest text-gold hover:text-white transition-colors duration-300 focus:outline-none"
                    id={`service-cta-${service.id}`}
                  >
                    <span className="font-semibold">Consultar Servicio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Big Bottom Center Conversion Link */}
        <div className="text-center mt-20">
          <p className="font-sans text-sm text-gray-400 mb-4 font-light">
            ¿Requieres múltiples servicios o un paquete integral personalizado para tu evento?
          </p>
          <a
            href="https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20un%20paquete%20integral%20personalizado%20para%20un%20evento."
            target="_blank"
            rel="noopener noreferrer"
            id="services-pack-cta"
            className="inline-flex items-center space-x-2 border-b border-gold hover:border-white py-1 text-gold hover:text-white transition-colors duration-300 font-sans text-xs uppercase tracking-widest font-semibold"
          >
            <span>Armar Paquete Personalizado</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
