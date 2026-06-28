import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds, then hide after 8 seconds
    const timerShow = setTimeout(() => setShowTooltip(true), 3000);
    const timerHide = setTimeout(() => setShowTooltip(false), 9000);

    return () => {
      clearTimeout(timerShow);
      clearTimeout(timerHide);
    };
  }, []);

  const whatsappUrl = "https://wa.me/51936188799?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20para%20eventos.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="mb-3 max-w-xs bg-dark-light border border-gold/30 text-white text-sm py-2 px-4 rounded-xl shadow-xl shadow-black/50 pointer-events-auto relative"
          >
            <p className="font-sans text-xs">
              👑 <strong className="text-gold">HG Catering</strong>
              <br />
              ¿Listo para cotizar tu evento? Escríbenos ahora.
            </p>
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-dark-light border-r border-b border-gold/30 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="whatsapp-floating-btn"
        className="pointer-events-auto relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20ba5a] transition-colors focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#0F0F0F]"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Double pulsing outline */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping -z-10" />
        <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-40 animate-pulse -z-20 scale-125" />
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
      </motion.a>
    </div>
  );
}
