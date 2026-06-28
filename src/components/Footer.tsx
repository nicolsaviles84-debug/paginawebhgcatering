import React from "react";
import { MessageCircle, MapPin, Phone, Mail, Clock, ArrowUp, ShieldCheck } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = "https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20para%20eventos.";

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="footer-section" className="bg-[#0A0A0A] border-t border-gold/10 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle bottom glows */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-10 w-[300px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer row: Brand, Links, Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-gold/10">
          
          {/* Column 1: Brand & Desc */}
          <div className="md:col-span-5 space-y-6">
            <a
              href="#inicio"
              onClick={(e) => handleLinkClick(e, "#inicio")}
              className="flex items-center space-x-2 group focus:outline-none"
              id="footer-logo"
            >
              <div className="relative flex items-center justify-center hover:scale-105 transition-transform duration-300">
                <Logo size={44} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-[0.2em] font-bold text-white">
                  HG CATERING
                </span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-gray-400 font-sans -mt-1">
                  Puerto Maldonado
                </span>
              </div>
            </a>

            <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
              Brindamos servicios profesionales y de alta categoría para la organización integral de eventos sociales, privados y corporativos. Dedicados a garantizar experiencias memorables y exclusivas en el corazón de Madre de Dios.
            </p>

            {/* Quick Contact Badge */}
            <div className="inline-flex items-center space-x-2 bg-gold/5 border border-gold/20 px-3.5 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span className="font-sans text-[10px] tracking-wide text-gold uppercase font-semibold">
                Garantía de Satisfacción 100%
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-semibold text-white tracking-wider">
              Navegación
            </h4>
            <div className="h-[1px] w-8 bg-gold" />
            <ul className="space-y-2">
              {[
                { label: "Inicio", href: "#inicio" },
                { label: "Sobre Nosotros", href: "#nosotros" },
                { label: "Servicios de Lujo", href: "#servicios" },
                { label: "Galería de Fotos", href: "#galeria" },
                { label: "Métodos de Pago", href: "#pagos" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-xs text-gray-400 hover:text-gold transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>•</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-base font-semibold text-white tracking-wider">
              Contacto & Soporte
            </h4>
            <div className="h-[1px] w-8 bg-gold" />
            
            <ul className="space-y-3.5">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="font-sans text-xs text-gray-400 leading-relaxed">
                  Puerto Maldonado, Madre de Dios, Perú
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a
                  href="tel:+51936188799"
                  className="font-sans text-xs text-gray-400 hover:text-gold transition-colors"
                >
                  +51 936 188 799
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="font-sans text-xs text-gray-400">
                  contacto@hgcatering.com
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="font-sans text-xs text-gray-400">
                  Atención Comercial: Lunes a Sábado <br /> 8:00 AM - 8:00 PM
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom footer row: Copyrights & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p className="font-sans text-[11px] text-gray-500">
              © {currentYear} <strong className="text-gray-400 font-normal">HG CATERING</strong>. Todos los derechos reservados.
            </p>
            <span className="hidden sm:inline text-gray-600">|</span>
            <p className="font-sans text-[11px] text-gray-500">
              Diseñado exclusivamente para el mercado premium de eventos de lujo.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Quick WhatsApp button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-whatsapp-btn"
              className="flex items-center space-x-1.5 bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500 hover:text-white px-3 py-1.5 rounded-full transition-all duration-300 font-sans text-[10px] uppercase tracking-widest font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp Directo</span>
            </a>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-gold/20 hover:border-gold hover:bg-gold hover:text-dark text-gold transition-all duration-300 focus:outline-none"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
