import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Skill from "../components/Skill";
import Prjcts from "../components/Prjcts";
import Work from "../components/Work";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skill />
      <Prjcts />
      <Work />
      <Contact />
    </div>
  );
};

export default Home;
