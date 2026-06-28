import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import PaymentMethods from "./components/PaymentMethods";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="bg-[#0F0F0F] text-white min-h-screen selection:bg-gold selection:text-dark">
      {/* Decorative Golden Ornaments Floating in Background */}
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-gold/5 to-transparent pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* Hero Banner */}
          <Hero />

          {/* About Us section */}
          <About />

          {/* Core Services portfolio */}
          <Services />

          {/* Photo gallery */}
          <Gallery />

          {/* Competitive advantages */}
          <WhyChooseUs />

          {/* Payment methods list */}
          <PaymentMethods />

          {/* High-conversion final call-to-action */}
          <CTA />
        </main>

        {/* Brand Footer */}
        <Footer />

        {/* Pulsating floating WhatsApp widget */}
        <WhatsAppFloat />
      </div>
    </div>
  );
}

