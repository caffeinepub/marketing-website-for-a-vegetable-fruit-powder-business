import Header from './components/site/Header';
import HeroSection from './components/site/HeroSection';
import ProductsSection from './components/site/ProductsSection';
import AboutSection from './components/site/AboutSection';
import ContactSection from './components/site/ContactSection';
import Footer from './components/site/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
