import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TheGoods from "./components/TheGoods";
import Process from "./components/Process";
import Minds from "./components/Minds";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />

      <Hero />

      <TheGoods />

      <Process />

      <Minds />

      <Contact />

      <Footer />
    </main>
  );
}