import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { InternetIdentityProvider } from './hooks/useInternetIdentity';
import Header from './components/site/Header';
import HeroSection from './components/site/HeroSection';
import ProductsSection from './components/site/ProductsSection';
import AboutSection from './components/site/AboutSection';
import OrderSection from './components/site/OrderSection';
import OrdersSection from './components/site/OrdersSection';
import ContactSection from './components/site/ContactSection';
import Footer from './components/site/Footer';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <OrderSection />
        <OrdersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <AppContent />
      </InternetIdentityProvider>
    </QueryClientProvider>
  );
}

export default App;
