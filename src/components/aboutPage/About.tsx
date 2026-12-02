"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import {
  Pagination,
  Mousewheel,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import HeaderSection from "./components/section/HeaderSection";
import WhoWeAreSection from "./components/section/WhoWeAreSection";
import CoreIdeasSection from "./components/section/CoreIdeasSection";
import BrokerSection from "./components/BrokerSection";
import ClientSpeakSection from "./components/ClientSpeakSection";
import TeamSection from "./components/TeamSection";

const About = () => {
    const isDesktop = useMediaQuery("(min-width: 992px)");
      const modulesModified = isDesktop
        ? [Pagination, Mousewheel]
        : [Pagination, Mousewheel];
  return (
    <>
      <HeaderSection />
      <Swiper
        direction="vertical"
        modules={[Pagination, Mousewheel]}
        mousewheel={{ forceToAxis: true }}
        pagination={{ clickable: true }}
        style={{ height: "100dvh" }}
        className={isDesktop ? "show-pagination" : "hide-pagination"}
      >
        <SwiperSlide>
          <WhoWeAreSection />
        </SwiperSlide>
        <SwiperSlide>
          <CoreIdeasSection />
        </SwiperSlide>
        <SwiperSlide>
          <BrokerSection />
        </SwiperSlide>
        {/* <SwiperSlide>
          <ClientSpeakSection />
        </SwiperSlide> */}
        <SwiperSlide>
          <TeamSection />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default About;
