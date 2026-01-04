import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import ProductShowcase from "@/components/ProductShowcase";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroCarousel />
        <ProductShowcase />
        <About />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
