"use client";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  useGSAP(() => {
    // Form field sequential animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(".contact-title", {
      y: 50,
      opacity: 0,
      duration: 0.8,
    })
      .from(
        ".contact-subtitle",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.4"
      )
      .from(
        ".form-field",
        {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.5,
        },
        "-=0.3"
      );
  });

  return (
    <section id="contact" className="contact-section py-20 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="contact-title text-4xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="contact-subtitle text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach
            out!
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
