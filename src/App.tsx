import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<string>('');

  const handleSelectProduct = (productName: string) => {
    setSelectedProduct(productName);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172B42]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProductsSection onSelectProduct={handleSelectProduct} />
        <ManufacturingSection />
        <WhyChooseSection />
        <ContactSection selectedProduct={selectedProduct} />
      </main>
      <Footer />
    </div>
  );
}
