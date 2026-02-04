"use client";
import React, { use, useEffect } from "react";
import Hero from "./Hero/Hero";
import Destination from "@/Destination/Destination";
import Hotels from "@/Hotels/Hotels";
import WhyChoose from "./WhyChoose/WhyChoose";
import Reviews from "./Reviews/Reviews";
import News from "./News/News";
import NewsLetter from "./NewsLetter/NewsLetter";
import Footer from "./Footer/Footer";
import ScrollToTop from "../Helper/ScrollToTop";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    const initAOS = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
        anchorPlacement: "top-bottom",
      });
    };
    initAOS();
  }, []);
  return (
    <div className="overflow-hidden ">
      <Hero />
      <Destination />
      <Hotels />
      <WhyChoose />
      <Reviews />
      <News />
      <NewsLetter />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;
