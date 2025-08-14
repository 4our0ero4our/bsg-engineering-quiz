import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Founders from "../components/Founders";
import Events from "../components/Events";
import Reviews from "../components/Reviews";
import Partners from "../components/Partners";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Founders />
        <Events />
        <Reviews />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
