import React from "react";
import HeroSection from "./components/HeroSection";
import SecondPage from "./components/secoundPage";
import ThirdPage from "./components/ThirdPage";
import FourthPage from "./components/FourthPage";
import FifthPage from "./components/FifthPage";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <HeroSection />
      <SecondPage/>
           <ThirdPage/>
           <FourthPage/>
           <FifthPage/>
           <Footer/>
    </>
  );
};

export default App;
