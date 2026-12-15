import { AboutUs, Hero, Contact } from "../components";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Industries from "../components/sections/Industries";
import OurWork from "../components/sections/OurWork";
import HomeFaq from "../components/sections/HomeFaq";
import FinalCta from "../components/sections/FinalCta";

const Home = () => (
  <>
    <Hero />
    <Services />
    <Process />
    <WhyChooseUs />
    <Industries />
    <OurWork />
    <HomeFaq />
    <FinalCta />
    <AboutUs />
    <Contact />
  </>
);

export default Home;
