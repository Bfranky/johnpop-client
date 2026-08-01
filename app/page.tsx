import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import About    from "./components/About";
import Services from "./components/Services";
import Gallery  from "./components/Gallery";
import Reviews  from "./components/Reviews";
import Contact  from "./components/Contact";
import Footer   from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Divider */}
        <div className="divider-gold max-w-5xl mx-auto" />

        <About />

        <div className="divider-gold max-w-5xl mx-auto" />

        <Services />

        <div className="divider-gold max-w-5xl mx-auto" />

        <Gallery />

        <div className="divider-gold max-w-5xl mx-auto" />

        <Reviews />

        <div className="divider-gold max-w-5xl mx-auto" />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
