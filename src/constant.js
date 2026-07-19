// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import gsapLogo from "./assets/tech_logo/gsap.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
// import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
// import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
// import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import postgreLogo from "./assets/tech_logo/postgre.png";
import csharpLogo from "./assets/tech_logo/csharp.png";
import huggingfaceLogo from "./assets/tech_logo/huggingface.png";
import kaggleLogo from "./assets/tech_logo/kaggle.png";
import n8nLogo from "./assets/tech_logo/n8n.png";
import dockerLogo from "./assets/tech_logo/docker.png";

// Experience Section Logo's
import schoolLogo from "./assets/company_logo/Skillbit-Logo.webp";

// Education Section Logo's
import glaLogo from "./assets/education_logo/gla_Logo.png";
import bsaLogo from "./assets/education_logo/bsa_logo.jpg";
import vpsLogo from "./assets/education_logo/vps_Logo.jpg";

// Project Section Logo's
import emsLogo from "./assets/work_logo/ems_pic.png";
import carbonLogo from "./assets/work_logo/carbon_pic.png";
import weatherLogo from "./assets/work_logo/weather-app.png";
import todoLogo from "./assets/work_logo/todo.png";
import freightLogo from "./assets/work_logo/freight.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "GSAP", logo: gsapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "C#", logo: csharpLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
      { name: "Hugging Face", logo: huggingfaceLogo },
      { name: "Kaggle", logo: kaggleLogo },
      { name: "n8n", logo: n8nLogo },
      { name: "Docker", logo: dockerLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: schoolLogo,
    role: "Frontend Intern",
    company: "Skillbit Technologies",
    date: "September 2021 - August 2022",
    desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    skills: ["HTML", "CSS", "Javascript", "Bootstrap", "Figma", "Material UI"],
  },
];

export const education = [
  {
    id: 0,
    img: glaLogo,
    school:
      "Dr. B.R Ambedkar National Institute of Technology Jalandhar, Punjab",
    date: "Aug 2023 - Present",
    grade: "6.7 CGPA",
    desc: "I am currently pursuing a Bachelor of Technology (B.Tech) in Information Technology at Dr. B. R. Ambedkar National Institute of Technology (NIT), Jalandhar, Punjab. I am in my 3rd year of the program, actively developing a strong foundation in computer science fundamentals, software development, data structures & algorithms, and emerging technologies.",
    degree: "Bachelor of Technology - B.Tech",
  },
  {
    id: 1,
    img: vpsLogo,
    school: "Little Flower House Kakarmatta, Varanasi",
    date: "Apr 2020 - March 2021",
    // grade: "82.8%",
    desc: "I completed my class 12 education from Little Flower House Kakarmatta, Varanasi, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Vocal Music.",
    degree: "CBSE(XII) - PCM with Vocal Music",
  },
  {
    id: 2,
    img: bsaLogo,
    school: "Shandilya Public School Gayatri Nagar Colony, Varanasi",
    date: "Apr 2018 - March 2019",
    // grade: "82.2%",
    desc: "I completed my class 10 education from Shandilya Public School Gayatri Nagar Colony, under the CBSE board, where I studied Science with Social Science.",
    degree: "CBSE(X), Science with Social Science",
  },
];

export const projects = [
  {
    id: 0,
    title: "Employee Management System",
    description:
      "A powerful and user-friendly React.js application designed to manage employees and their assigned projects with ease. Simply add employee details such as name, email, role, and status, and the app securely stores everything in localStorage. Managers can easily assign projects to employees and view the details directly from their profiles. With quick search and filters available for employees, the system ensures teams stay organized while keeping project assignments simple. The intuitive interface provides a seamless experience, making it a must-have tool for small businesses and teams.",
    image: emsLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github: "https://github.com/aditya-raj24/employee-management-website",
    webapp: "https://aditya-raj24.github.io/employee-management-website/",
  },
  {
    id: 1,
    title: "Freight Railway Scheduling ML Model",
    description:
      "A Machine Learning project developed using a freight train dataset. The dataset was preprocessed and used to train a model, with the trained model behavior serialized and saved into a PKL file. The project includes a full-stack application with a backend deployed on Render and a frontend deployed on Vercel.",
    image: freightLogo,
    tags: [
      "Python",
      "Machine Learning",
      "Hugging Face",
      "Vercel",
      "Render",
      "React JS",
    ],
    github: "https://github.com/aditya-raj24/freight-railway-scheduling",
    webapp: "https://freight-ai-brown.vercel.app/",
  },
  {
    id: 2,
    title: "Carbon Footprint Tracker",
    description:
      "A React.js application designed to help users calculate their carbon emissions and set personalized reduction goals. The platform allows you to log daily activities such as travel, energy use, and food consumption, and instantly provides the estimated carbon footprint. With goal-setting features and progress tracking, the app empowers individuals to monitor their impact and stay motivated toward achieving a more sustainable lifestyle.",
    image: carbonLogo,
    tags: ["React JS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/aditya-raj24/carbon-footprint-website",
    webapp: "https://aditya-raj24.github.io/carbon-footprint-website/",
  },
  {
    id: 3,
    title: "Weather App",
    description:
      "A simple and interactive Weather Application built with HTML, CSS, and JavaScript. Users can enter the name of any city, and the app fetches real-time weather data using a public API. It displays essential details such as temperature, humidity, wind speed, and weather conditions in a clean, responsive interface. With intuitive design and instant results, this app makes it easy for users to stay updated with current weather information anywhere in the world.",
    image: weatherLogo,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/aditya-raj24/weather-app",
    webapp: "https://capable-lamington-f2a3bf.netlify.app/",
  },
  {
    id: 4,
    title: "To-Do App",
    description:
      "A lightweight and user-friendly To-Do List Application built with HTML, CSS, and JavaScript. Users can add, edit, and delete tasks while keeping track of their daily activities in a clean and responsive interface. The app stores tasks in the browser using localStorage, ensuring that the list is saved even after refreshing the page. With its simple design and smooth interactions, this app helps users stay organized and productive throughout the day.",
    image: todoLogo,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/aditya-raj24/To-do-App",
    webapp:
      "https://68a6f3b64e38f8b0fb29df5a--beamish-macaron-c1f292.netlify.app/",
  },

  // {
  //   id: 4,
  //   title: "Coding Master",
  //   description:
  //     "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
  //   image: cmLogo,
  //   tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
  //   github: "https://codingmasterweb.in/",
  //   webapp: "https://codingmasterweb.in/",
  // },
  // {
  //   id: 5,
  //   title: "Image Search App",
  //   description:
  //     "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
  //   image: imagesearchLogo,
  //   tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
  //   github: "https://github.com/codingmastr/Image-Search-App",
  //   webapp: "https://imagsearch.netlify.app/",
  // },
];
