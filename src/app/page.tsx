import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Products from "@/components/Products";
import WhyPartner from "@/components/WhyPartner";
import HowWeWork from "@/components/HowWeWork";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="page-fade">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Products />
      <WhyPartner />
      <HowWeWork />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
