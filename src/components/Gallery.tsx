import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ZoomIn, X, MessageCircle, Sparkles } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "catering" | "bebidas" | "servicio" | "eventos";
  categoryLabel: string;
  imageSrc: string;
  description: string;
  whatsappMsg: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("todos");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-catering",
      title: "Catering Premium",
      category: "catering",
      categoryLabel: "Catering & Banquetes",
      imageSrc: "/src/assets/images/catering_hero_1782576504371.jpg",
      description: "Mesas de buffet meticulosamente decoradas para banquetes lujosos y banquetes a medida.",
      whatsappMsg: "Hola, me gustaría cotizar su servicio de Catering Premium que vi en la galería.",
    },
    {
      id: "gal-bar",
      title: "Open Bar de Lujo",
      category: "bebidas",
      categoryLabel: "Barras & Cócteles",
      imageSrc: "/src/assets/images/catering_bar_1782576519472.jpg",
      description: "Mixología fina y presentación sofisticada de cócteles premium para celebraciones inolvidables.",
      whatsappMsg: "Hola, me gustaría cotizar su servicio de Open Bar que vi en la galería.",
    },
    {
      id: "gal-mozos",
      title: "Mozos y Atención",
      category: "servicio",
      categoryLabel: "Servicio Profesional",
      imageSrc: "/src/assets/images/catering_service_1782576547078.jpg",
      description: "Mozos profesionales con impecable presentación de etiqueta y servicio dedicado.",
      whatsappMsg: "Hola, me gustaría cotizar el servicio de Mozos Profesionales que vi en la galería.",
    },
    {
      id: "gal-comida",
      title: "Comida Gourmet",
      category: "catering",
      categoryLabel: "Catering & Banquetes",
      imageSrc: "/src/assets/images/catering_food_1782576533995.jpg",
      description: "Bocaditos y canapés de alta cocina, creados para encantar visualmente y al paladar.",
      whatsappMsg: "Hola, me gustaría solicitar información sobre los Bocaditos y Comida Gourmet que vi en la galería.",
    },
    {
      id: "gal-eventos",
      title: "Eventos Elegantes",
      category: "eventos",
      categoryLabel: "Organización & Resguardo",
      imageSrc: "/src/assets/images/catering_event_1782576561282.jpg",
      description: "Montajes lujosos con flores exóticas y decoraciones temáticas sofisticadas.",
      whatsappMsg: "Hola, me gustaría cotizar su servicio integral para Eventos Elegantes que vi en la galería.",
    },
    {
      id: "gal-celebraciones",
      title: "Fiestas y Celebraciones",
      category: "eventos",
      categoryLabel: "Organización & Resguardo",
      imageSrc: "/src/assets/images/catering_party_1782576689245.jpg",
      description: "Fiestas al aire libre rodeadas de naturaleza y alumbradas por espectaculares luces guirnalda.",
      whatsappMsg: "Hola, me gustaría cotizar su servicio de DJ y organización para Fiestas y Celebraciones que vi en la galería.",
    },
  ];

  const filterCategories = [
    { value: "todos", label: "Todos" },
    { value: "catering", label: "Catering" },
    { value: "bebidas", label: "Open Bar" },
    { value: "servicio", label: "Servicios" },
    { value: "eventos", label: "Eventos" },
  ];

  const filteredItems = activeFilter === "todos"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="galeria" className="relative py-24 bg-dark overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-[1px] bg-gold" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-bold">
              GALERÍA EXCLUSIVA
            </span>
            <div className="w-6 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Inspiración para tu <span className="text-gold italic">próximo evento</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            Explora instantes reales de nuestras puestas en escena, servicios de barras premium, banquetes gourmet y atención distinguida en Puerto Maldonado.
          </p>
        </div>

        {/* Filters Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`font-sans text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 border focus:outline-none ${
                activeFilter === cat.value
                  ? "bg-gold border-gold text-dark font-bold shadow-lg shadow-gold/15"
                  : "bg-dark-light border-gold/10 text-gray-400 hover:text-gold hover:border-gold/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative overflow-hidden rounded-2xl border border-gold/10 aspect-[4/3] bg-dark-light cursor-pointer shadow-lg hover:shadow-gold/10 hover:border-gold/30 transition-all duration-300"
                onClick={() => setSelectedItem(item)}
              >
                {/* Image */}
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Elegant overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-90 transition-opacity duration-300" />

                {/* Overlay Text Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end translate-y-2 sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300 z-10">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold mb-1">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-300 line-clamp-2 font-light">
                    {item.description}
                  </p>
                </div>

                {/* Zoom Icon floating */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark/80 backdrop-blur-sm border border-gold/20 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="w-5 h-5 text-gold" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/95 backdrop-blur-md"
            id="gallery-lightbox"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl bg-dark-light border border-gold/30 rounded-2xl overflow-hidden shadow-2xl shadow-black"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-dark/70 hover:bg-gold hover:text-dark text-white border border-gold/20 transition-colors focus:outline-none"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Image panel */}
                <div className="md:col-span-7 bg-black aspect-[4/3] md:aspect-auto md:h-[500px]">
                  <img
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Text & Action panel */}
                <div className="md:col-span-5 p-8 flex flex-col justify-between h-[500px] md:h-auto bg-dark-light">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-gold" />
                      <span className="font-sans text-[10px] tracking-wider uppercase text-gold font-bold">
                        {selectedItem.categoryLabel}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-3xl font-medium text-white leading-tight">
                      {selectedItem.title}
                    </h3>
                    
                    <div className="w-12 h-[1px] bg-gold" />
                    
                    <p className="font-sans text-sm text-gray-300 font-light leading-relaxed">
                      {selectedItem.description}
                    </p>
                    
                    <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                      Nuestros montajes para banquetes, barras y resguardo cuentan con asesoramiento personalizado de principio a fin, logrando un ambiente de alta distinción que deleitará a tus invitados.
                    </p>
                  </div>

                  {/* Immediate Action CTA */}
                  <div className="pt-6 border-t border-gold/10">
                    <a
                      href={`https://wa.me/51936188799?text=${encodeURIComponent(selectedItem.whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-dark font-sans text-xs uppercase tracking-widest font-bold py-3.5 rounded-full hover:shadow-lg hover:shadow-gold/15 transition-all duration-300 hover:scale-[1.02]"
                      id={`lightbox-cta-${selectedItem.id}`}
                    >
                      <MessageCircle className="w-4 h-4 fill-dark" />
                      <span>Consultar por WhatsApp</span>
                    </a>
                    <p className="text-center font-sans text-[10px] text-gray-500 mt-2 font-light">
                      Respuesta rápida por nuestro equipo comercial
                    </p>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
