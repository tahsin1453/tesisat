import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Features } from './components/Features';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toaster } from 'sonner@2.0.3';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors />
      <Header />
      <Hero />
      <Services />
      <Features />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
