import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, MessageCircle } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre Nosotros", href: "#nosotros" },
    { label: "Servicios", href: "#servicios" },
    { label: "Galería", href: "#galeria" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Métodos de Pago", href: "#pagos" },
  ];

  const whatsappUrl = "https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20para%20eventos.";

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-dark/90 backdrop-blur-md border-b border-gold/15 py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a
            href="#inicio"
            onClick={(e) => handleLinkClick(e, "#inicio")}
            className="flex items-center space-x-2 group focus:outline-none"
            id="brand-logo"
          >
            <div className="relative flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Logo size={44} />
              <div className="absolute inset-0 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 pointer-events-none" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.2em] font-bold text-white group-hover:text-gold transition-colors duration-300">
                HG CATERING
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gray-400 font-sans -mt-1">
                Puerto Maldonado
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="font-sans text-[13px] tracking-wider uppercase text-gray-300 hover:text-gold transition-colors duration-200 relative py-1 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="navbar-cta-desktop"
              className="flex items-center space-x-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-dark font-sans text-xs uppercase tracking-widest font-semibold px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 hover:scale-[1.03]"
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-4 h-4 fill-dark" />
              <span>Cotizar Ahora</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="inline-flex items-center justify-center p-2 rounded-full border border-gold/20 text-gray-300 hover:text-gold hover:border-gold/50 transition-colors focus:outline-none"
              aria-label="Abrir menú"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-dark-light/95 backdrop-blur-lg border-b border-gold/15 overflow-hidden"
            id="mobile-drawer-menu"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="block font-sans text-sm tracking-wider uppercase text-gray-300 hover:text-gold py-2 border-b border-white/5"
                >
                  {item.label}
                </motion.a>
              ))}
              
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="navbar-cta-mobile"
                className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-dark font-sans text-xs uppercase tracking-widest font-semibold py-3 rounded-full mt-4"
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.05 }}
              >
                <MessageCircle className="w-4 h-4 fill-dark" />
                <span>Solicitar Cotización</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
