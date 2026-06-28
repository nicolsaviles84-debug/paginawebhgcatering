import React from "react";
import { motion } from "motion/react";
import { CreditCard, Landmark, Coins, Check } from "lucide-react";

export default function PaymentMethods() {
  const methods = [
    {
      id: "yape",
      title: "Yape",
      subtitle: "Transferencia Directa Móvil",
      icon: Landmark,
      desc: "Paga de forma rápida y segura desde tu aplicativo móvil Yape escaneando nuestro código QR o ingresando nuestro número de contacto registrado.",
      features: ["Transferencia inmediata", "Confirmación al instante", "Cero comisiones"],
    },
    {
      id: "plin",
      title: "Plin",
      subtitle: "Transferencia Interbancaria Móvil",
      icon: CreditCard,
      desc: "Aceptamos pagos a través del aplicativo Plin integrado con tu banco preferido (Interbank, BBVA, Scotiabank, BanBif y otros).",
      features: ["Operación segura", "Sin costo de envío", "Disponible 24/7"],
    },
    {
      id: "efectivo",
      title: "Efectivo / Depósito",
      subtitle: "Moneda Nacional & Transferencias",
      icon: Coins,
      desc: "Realiza depósitos directos en ventanilla bancaria, transferencias vía banca por internet o abono en efectivo directo para coordinar tu reserva de forma tradicional.",
      features: ["Soles y Dólares", "Cuentas corporativas", "Comprobante de pago"],
    },
  ];

  return (
    <section id="pagos" className="relative py-24 bg-dark overflow-hidden">
      {/* Background radial soft light glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-[1px] bg-gold" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-bold">
              FACILIDADES DE PAGO
            </span>
            <div className="w-6 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Métodos de pago <span className="text-gold italic">flexibles y seguros</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            Facilitamos el proceso de reserva y contratación brindándote las opciones de pago digital y tradicional más utilizadas en el país, adaptadas a tu comodidad.
          </p>
        </div>

        {/* Minimalist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {methods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative overflow-hidden bg-dark-light border border-gold/15 rounded-3xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 group"
              >
                {/* Gold Card Ornament (Foil look) */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gold/10 to-transparent rounded-bl-full pointer-events-none transition-all duration-300 group-hover:from-gold/20" />
                
                <div className="space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-dark border border-gold/20 flex items-center justify-center text-gold group-hover:border-gold group-hover:bg-gold/10 transition-colors duration-300">
                      <IconComponent className="w-5 h-5 text-gold" />
                    </div>
                    {/* Tiny secure tag */}
                    <span className="font-sans text-[9px] tracking-widest uppercase border border-gold/30 text-gold px-2.5 py-1 rounded-full bg-gold/5">
                      Seguro
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-semibold text-white group-hover:text-gold transition-colors duration-300">
                      {method.title}
                    </h3>
                    <p className="font-sans text-[11px] text-gray-400 uppercase tracking-widest font-light">
                      {method.subtitle}
                    </p>
                  </div>

                  <p className="font-sans text-xs text-gray-400 leading-relaxed font-light min-h-[72px]">
                    {method.desc}
                  </p>

                  <div className="w-full h-[1px] bg-gold/10" />

                  {/* Bullet features */}
                  <ul className="space-y-2.5">
                    {method.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2 text-[11px] font-sans text-gray-300 font-light">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-gold" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Informative note */}
        <p className="text-center font-sans text-xs text-gray-500 mt-12 font-light">
          * Nota: El servicio se reserva formalmente abonando el porcentaje acordado en la propuesta comercial. Brindamos boletas y facturas para empresas.
        </p>

      </div>
    </section>
  );
}
