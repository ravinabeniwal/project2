import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Hero from '../components/landing/Hero.jsx';
import About from '../components/landing/About.jsx';
import Services from '../components/landing/Services.jsx';
import LeadForm from '../components/landing/LeadForm.jsx';
import Toast from '../components/ui/Toast.jsx';
import useToast from '../hooks/useToast.js';

export default function Landing() {
  const { toasts, showToast, dismiss } = useToast();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <LeadForm onSuccess={showToast} />
      </main>
      <Footer />
      <Toast toasts={toasts} dismiss={dismiss} />
    </>
  );
}
