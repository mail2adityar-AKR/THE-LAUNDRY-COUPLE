import { useState } from 'react';
import About from './components/About';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import WhatsAppModal from './components/WhatsAppModal';
import WhyChooseUs from './components/WhyChooseUs';

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
}

export default function App() {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    title: 'Chat on WhatsApp',
    message: '',
  });

  const handleOpenWhatsAppModal = (
    message: string,
    title = 'Chat on WhatsApp'
  ) => {
    setModalState({
      isOpen: true,
      title,
      message,
    });
  };

  const handleCloseWhatsAppModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFD] text-[#243342]">
      <Navbar onWhatsAppClick={handleOpenWhatsAppModal} />

      <main className="flex-1">
        <Hero onWhatsAppClick={handleOpenWhatsAppModal} />
        <About />
        <Services onWhatsAppClick={handleOpenWhatsAppModal} />
        <WhyChooseUs />
        <HowItWorks onWhatsAppClick={handleOpenWhatsAppModal} />
        <Testimonials />
        <Contact onWhatsAppClick={handleOpenWhatsAppModal} />
        <CallToAction />
      </main>

      <Footer />
      <FloatingWhatsApp onWhatsAppClick={handleOpenWhatsAppModal} />

      <WhatsAppModal
        isOpen={modalState.isOpen}
        title={modalState.title}
        message={modalState.message}
        onClose={handleCloseWhatsAppModal}
      />
    </div>
  );
}
