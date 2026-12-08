import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Schedule from "./components/Schedule.jsx";
import CareerSection from "./components/CareerSection.jsx";
import RunwaySection from "./components/RunwaySection.jsx";
import Register from "./components/Register.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";
import Marquee from "./components/Marquee.jsx";

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Schedule />
        <CareerSection />
        <RunwaySection />
        <Register />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
