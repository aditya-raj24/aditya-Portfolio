// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constant";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient"
    style={{
      clipPath: "polygon(0 0, 100% 0, 100% 98%, 75% 95%, 0 100%)",
      WebkitClipPath: "polygon(0 0, 100% 0, 100% 98%, 75% 95%, 0 100%)",
    }}
  >
    {/* Section Title */}
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
      <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3"></div>
      <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-3xl mx-auto">
        A collection of my technical skills and expertise honed through various
        projects and experiences.
      </p>
    </div>

    {/* Skill Categories */}
    <div className="flex flex-wrap justify-center gap-6">
      {SkillsInfo.map((category) => (
        <Tilt
          key={category.title}
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          perspective={1000}
          scale={1.05}
          transitionSpeed={1000}
          gyroscope={true}
          className="w-full sm:w-[48%] lg:w-[45%] bg-gray-900 backdrop-blur-md px-6 py-8 rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
        >
          <h3 className="text-2xl sm:text-3xl font-semibold text-gray-300 mb-6 text-center">
            {category.title}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-start sm:justify-center space-x-2 
             border-2 border-gray-700 rounded-full py-3 px-4 
             min-w-[120px] max-w-[180px] text-center break-words"
              >
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-gray-300 whitespace-normal break-words">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </Tilt>
      ))}
    </div>
  </section>
);

export default Skills;
