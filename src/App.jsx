import Hero from "./components/hero";
import Gallery from "./components/gallery";
import Navbar from "./components/navbar";
import Team from "./components/team";
import Testimonials from "./components/testimonials";
import Values from "./components/values";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Values />
      <Team />
      <Gallery />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
