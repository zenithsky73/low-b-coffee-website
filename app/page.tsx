import LoadingScreen from "../components/LoadingScreen";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Menu from "../components/Menu";
import Experience from "../components/Experience";
import Gallery from "../components/Gallery";
import VisitUs from "../components/VisitUs";
import Footer from "../components/Footer";
{/*import FloatingButton from "../components/FloatingButton";*/}

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Experience />
      <Gallery />
      <VisitUs />
      <Footer />
      {/*<FloatingButton /> */}
    </>
  );
}