"use client";

import { motion } from "framer-motion";
import ProgressBar from "./ProgressBar";

const skills = [
  { name: "JavaScript/TypeScript", level: 90 },
  { name: "React/Next.js", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "UI/UX Design", level: 75 },
  { name: "Three.js", level: 70 },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-900 to-black relative">
      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4 text-white">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white">My Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              I&apos;m a passionate full-stack developer with 3+ years of
              experience creating digital experiences that blend beautiful
              design with robust functionality.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I specialize in modern web technologies and love bringing creative
              ideas to life through code.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-white">Skills & Technologies</h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <ProgressBar
                  key={skill.name}
                  skill={skill}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
