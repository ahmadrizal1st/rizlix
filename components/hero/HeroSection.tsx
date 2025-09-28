"use client";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleBackground from "./ParticleBackground";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  useGSAP(() => {
    // Text reveal animation
    gsap
      .timeline()
      .from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      .from(
        ".hero-subtitle",
        {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .from(
        ".hero-button",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
        },
        "-=0.4"
      );

    // Floating elements
    gsap.to(".floating-element", {
      y: 10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2,
    });
  });

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <ParticleBackground />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1
          className="hero-title text-6xl md:text-8xl font-bold mb-6 text-white drop-shadow-2xl"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Hello, I&apos;m{" "}
          <motion.span
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% 200%" }}
          >
            Ahmad Rizal
          </motion.span>
        </motion.h1>

        <motion.p
          className="hero-subtitle text-xl md:text-2xl text-gray-200 mb-8 drop-shadow-lg"
          whileHover={{ scale: 1.02 }}
        >
          Full Stack Developer & UI/UX Enthusiast
        </motion.p>

        <div className="flex gap-6 justify-center flex-wrap">
          <motion.button
            className="hero-button bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>

          <motion.button
            className="hero-button border-2 border-white text-white px-8 py-3 rounded-full font-semibold backdrop-blur-sm bg-white/10 hover:bg-white/20"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(255, 255, 255, 0.2)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
        </div>
      </div>

      {/* Floating elements */}
      <div className="floating-element absolute bottom-10 left-10 w-4 h-4 bg-blue-500 rounded-full opacity-50"></div>
      <div className="floating-element absolute top-20 right-20 w-6 h-6 bg-purple-500 rounded-full opacity-30"></div>
      <div className="floating-element absolute top-1/2 left-1/4 w-3 h-3 bg-green-500 rounded-full opacity-40"></div>
    </section>
  );
}
