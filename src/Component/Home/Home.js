import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Carouse from "../Carousal/Carouse";
import Downcarouse from "../down-carouse/downcarouse";
import Section from "../section/section";
import Section1 from "../Section1/Section1";
import Section2 from "../Section2/Section2";
import Section3 from "../Section3/Section3";
import Section4 from "../Section4/Section4";
import WhyChooseUs from "../WhyChooseUs/WhyChooseUs";
import ShowroomGallery from "../ShowroomGallery/ShowroomGallery";
import ContactSection from "../ContactSection/ContactSection";

function Home() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  return (
    <div id="top">
      <Carouse />
      <Downcarouse />
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <WhyChooseUs />
      <ShowroomGallery />
      <ContactSection />
    </div>
  );
}

export default Home;
