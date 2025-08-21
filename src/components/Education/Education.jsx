import React from "react";
import { education } from "../../constant"; // Import the education data

const Education = () => {
  return (
    <section
      id="education"
      className="relative z-10 py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        {/* Vertical Line (centered and outside card container) */}
        <div className="hidden sm:block absolute left-1/2 top-0 w-1 bg-white h-full transform -translate-x-1/2 z-0" />

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="relative flex flex-col sm:flex-row items-center sm:justify-between mb-20"
          >
            {/* Timeline Dot */}
            <div className="hidden sm:flex absolute left-1/2 transform -translate-x-1/2 bg-white border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full z-10 shadow-md">
              <img
                src={edu.img}
                alt={`${edu.school} logo`}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Education Card */}
            <div
              className={`w-full sm:w-[45%] bg-gray-900 border border-white rounded-2xl p-6 sm:p-8 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] backdrop-blur-md transition-transform hover:scale-105
      ${index % 2 === 0 ? "sm:ml-auto" : "sm:mr-auto"} mt-10 sm:mt-0`}
            >
              {/* Header */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-white rounded-md overflow-hidden">
                  <img
                    src={edu.img}
                    alt={`${edu.school} logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-gray-300">{edu.school}</p>
                  <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
                </div>
              </div>

              {/* Description */}
              {/* <p className="text-gray-400 font-bold">Grade: {edu.grade}</p> */}
              <p className="text-gray-400 mt-2">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
