import Header from "./components/Header/header";
import Navbar from "./components/Navbar/navbar";
import Hero from "./components/Hero/hero";
import Products from "./components/Products/products";
import Shipping from "./components/Shipping/shipping";
import CrossBorder from "./components/CrossBorder/crossborder";
import Growth from "./components/Growth/growth";
import Financial from "./components/Financial/finanical";
import AIProducts from "./components/AIProducts/aiproducts";
import Features from "./components/Features/feature";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/faq";
import Footer from "./components/Footer/footer";

function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <Hero />
      <Products />
      <Shipping />
      <CrossBorder />
      <Growth />
      <Financial />
      <AIProducts />
      <Features />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
}

export default Home;