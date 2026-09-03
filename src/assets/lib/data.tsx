import htmlicon from "../../assets/icons/htmlicon.svg";
import {
  SiStreamlit,
  SiPandas,
  SiNumpy,
  SiPlotly,
  SiScikitlearn
} from "react-icons/si";
// import boostrapicon from "../../assets/icons/boostrapicon.svg";
// import genai from "../../assets/icons/genai.svg"
import streamlit from "../../assets/icons/streamlit.svg"
import pandas from "../../assets/icons/pandas.svg"
import numpy from "../../assets/icons/numpy.svg"
import plotly from "../../assets/icons/plotly.svg"
import scikitlearn from "../../assets/icons/scikitlearn.svg"

import cssicon from "../../assets/icons/cssicon.svg";
import discordapiicon from "../../assets/icons/discordapiicon.png";
import javascripticon from "../../assets/icons/javascripticon.svg";
import typescripticon from "../../assets/icons/typescripticon.svg";
import reacticon from "../../assets/icons/reacticon.svg";
import nextjsicon from "../../assets/icons/nextjsicon.svg";
import nodejsicon from "../../assets/icons/nodejsicon.svg";
import tailwindcssicon from "../../assets/icons/tailwindicon.svg";
import mongodbicon from "../../assets/icons/mongoicon.svg";

import restapi from '../icons/restapi.svg'
import expressicon from "../../assets/icons/expressicon.svg";
import nextjsiconwhite from "../../assets/icons/nextjsiconwhite.svg";
import expressiconwhite from "../../assets/icons/expressiconwhite.svg";
import { GoHome, GoPerson, GoMail, GoStack, GoProject } from "react-icons/go";
import { FiGithub, FiLink, FiLinkedin, FiMail } from "react-icons/fi";
import Imprint from "../../components/Imprint";
import Privacy from "../../components/Privacy";
import notionapiicon from "../../assets/icons/notionapiicon.jpg"
import slackapiicon from "../../assets/icons/slackapiicon.png"
import cpulsicon from "../../assets/icons/c++icon.png"
import zemdocss from "../../assets/icons/zemdocss.png"
// import pythonicon from "../../assets/icons/pythonicon.png"
import rubyicon from "../../assets/icons/rubyicon.png"
import medalicon from "../../assets/icons/medalicon.png"
import aboutmeicon from "../../assets/icons/aboutmeicon.png"
import hobbiesicon from "../../assets/icons/hobbiesicon.png"
import blogsicon from "../../assets/icons/blogsicon.png"
import icon from "../../assets/img/icon.png"
import zemprofiles from "../../assets/icons/zemprofiles.png"
// import youtubeicon from "../../assets/icons/youtubeicon.png"
// import zemshowcase from "../../assets/icons/zemshowcase.png"
import zempostsicon from "../../assets/icons/zemposts.png"
import astroicon from "../../assets/icons/astroicon.png"
import zemdocs from "../../assets/icons/zemdocs.png"
//  import profilepicture from "../../assets/img/Zemerik.png"
import llm from "../../assets/icons/llm.svg"
import langchain from "../../assets/icons/langchain.svg"

import rag from "../../assets/icons/rag.svg"
import generativeAi from "../../assets/icons/generative-ai.svg"

import aws from "../../assets/icons/aws.svg"
import github from "../../assets/icons/github.svg"
import sql from "../../assets/icons/sql.svg"
 
export const headerIntroData = {
  title: {
    de: "Hi, ich bin Prayas",
    en: "Hi, I'm Prayas",
  },
  subtitle: "A Passionate Developer",
  description: {
    de: "",
    en: "",
  },
  buttons: [
    {
      name: "Contact",
      label: {
        de: "Kontaktiere mich",
        en: "Contact me",
      },
      icon: FiMail,
      color: "main-btn",
    },
    {
      name: "Projects",
      label: {
        de: "Meine Projekte",
        en: "My Projects",
      },
      icon: FiGithub,
      color: "secondary-btn",
    },
  ],
  profilepicture: icon,
} as const;

export const projectsData = [
  {
    title: "MutliVera Ai",
    description:
      "Posten und vernetzen Sie sich mit Entwicklern",
    description_EN:
      "Chatgpt clone",
 technologies: [
    { name: "JavaScript", icon: javascripticon },
    { name: "TypeScript", icon: typescripticon },
    { name: "NodeJS", icon: nodejsicon },
    { name: "ReactJS", icon: reacticon }
  ],
      image: zempostsicon,
      deploymenturl: "https://multiveramonolithic-2.onrender.com",
      githuburl: "https://github.com/prayasg791/MultiVeraAI",
      githubicon: FiGithub,
      deploymenticon: FiLink,
      colors: {
        main: "main-btn",
        second: "secondary-btn",
        icon: "white",
        projectcolor: "#70B9BE",
      },
    },  
  {
    title: "Ai Resume Analyzer",
    description:
      "Entdecken und vernetzen Sie sich mit Entwicklern",
    description_EN:
      "An AI-powered resume analyzer that evaluates resumes, identifies skill gaps, and provides personalized feedback.",
      technologies: [
        { name: "JavaScript", icon: javascripticon },
        { name: "Typescript", icon: typescripticon },
        { name: "NodeJS", icon: nodejsicon },
        { name: "ReactJS", icon: reacticon},
      ],
      image: zemprofiles,
      deploymenturl: "https://ai-resume-analyzer-5qvl.vercel.app/",
      githuburl:
        "https://github.com/prayasg791/Ai-resume-Analyzer",
      githubicon: FiGithub,
      deploymenticon: FiLink,
      colors: {
        main: "main-btn",
        second: "secondary-btn",
        icon: "white",
        projectcolor: "#FFD5BD",
      },
    },
{
  title: "AI Mock Interview",
  description:
    "Eine KI-gestützte Plattform zur Vorbereitung auf Vorstellungsgespräche",
  description_EN:
    "An AI-powered platform that helps users practice interviews and improve their interview skills",
  technologies: [
    { name: "Astro", icon: astroicon },
    { name: "JavaScript", icon: javascripticon },
    { name: "TypeScript", icon: typescripticon },
    { name: "ReactJS", icon: reacticon },
    { name: "NodeJS", icon: nodejsicon },
  ],
  image: zemdocs,
  deploymenturl: "https://ai-mock-interview-black-beta.vercel.app",
  githuburl: "https://github.com/prayasg791/Ai_Mock_Interview",
  githubicon: FiGithub,
  deploymenticon: FiLink,
  colors: {
    main: "main-btn",
    second: "secondary-btn",
    icon: "white",
    projectcolor: "#E3964A",
  },
},
{
  title: "Oil & Gas Pipeline Incident Monitoring & Cost Estimator",
  description:
    "Eine KI-gestützte Plattform zur Vorbereitung auf Vorstellungsgespräche",
  description_EN:
    "An full-stack data analytics and predictive machine learning dashboard over 15+ years of official US PHMSA incident records (2010–2026).",
technologies: [
  { name: "Streamlit", icon: streamlit },
  { name: "Pandas", icon: pandas },
  { name: "NumPy", icon: numpy },
  { name: "Plotly Express", icon: plotly },
  { name: "Scikit-Learn", icon: scikitlearn },
],
  image: zemdocss,
  deploymenturl: "https://oil-gas-pipeline-monitoring-3utwm52hfbkycskznrzswb.streamlit.app/",
  githuburl: "https://github.com/prayasg791/oil-gas-pipeline-monitoring",
  githubicon: FiGithub,
  deploymenticon: FiLink,
  colors: {
    main: "main-btn",
    second: "secondary-btn",
    icon: "white",
    projectcolor: "#E3964A",
  },
}
] as const;

export const liveTickerData = {
  content: {
    de: "Weitere Projekte auf Github",
    en: "More Projects on Github",
  },
} as const;

export const skillsDataWeb = [
  {
    skillsTitle: "Web Development",
    skills: [
      {
        title: "HTML",
        hash: "#HTML",
        icon: htmlicon,
        color: "#F1662A",
      },
      {
        title: "CSS",
        hash: "#CSS",
        icon: cssicon,
        color: "#1572B6",
      },
      {
        title: "JavaScript",
        hash: "#JavaScript",
        icon: javascripticon,
        color: "#F7DF1E",
      },
      {
        title: "React",
        hash: "#React",
        icon: reacticon,
        color: "#61DAFB",
      },
      {
        title: "Next.js",
        hash: "#Next.js",
        icon: [nextjsicon, nextjsiconwhite],
        color: ["#000000", "#FFFFFF"],
      },
      {
        title: "Node.js",
        hash: "#Node.js",
        icon: nodejsicon,
        color: "#339933",
      },
      {
        title: "Express.js",
        hash: "#Express.js",
        icon: [expressicon, expressiconwhite],
        color: ["#000000", "#FFFFFF"],
      },
      {
        title: "Tailwind CSS",
        hash: "#Tailwind",
        icon: tailwindcssicon,
        color: "#38B2AC",
      },
      {
        title: "MongoDB",
        hash: "#MongoDB",
        icon: mongodbicon,
        color: "#449C45",
      },
      {
        title: "SQL",
        hash: "#SQL",
        icon: sql,
        color: "#007ACC",
      }
    ],
  },
] as const;

export const skillsDataDesign = [
  {
    skillsTitle: "AI / Generative AI",
    skills: [
      {
        title: "Generative AI",
        hash: "#GenerativeAI",
        icon: generativeAi,
        color: "#F24E1E",
      },
      {
        title: "LLMs",
        hash: "#LLMs",
        icon: llm,
        color: "#FF61F6",
      },
      {
        title: "LangChain",
        hash: "#LangChain",
        icon: langchain,
        color: "#00C4CC",
      },
      {
        title: "LangGraph",
        hash: "#LangGraph",
        icon: langchain,
        color: "#F24E1E",
      },
      {
        title: "RAG",
        hash: "#RAG",
        icon: rag,
        color: "#FF61F6",
      },
    ],
  },
] as const;

export const skillsDataCMS = [
  {
    skillsTitle: "Languages & Tools",
    skills: [
      {
        title: "C++",
        hash: "#C++",
        icon: cpulsicon,
        color: "#21759B",
      },
      {
        title: "AWS",
        hash: "#AWS",
        icon: aws,
        color: "#7AB55C",
      },
      {
        title: "GitHub",
        hash: "#GitHub",
        icon: github,
        color: "#4353FF",
      },
      {
        title: "REST APIs",
        hash: "#RESTAPIs",
        icon: restapi,
        color: "#009688",
      },
    ],
  },
] as const;

export const navLinks = [
  { de: "Home", en: "Home", hash: "#home", icon: GoHome },
  { de: "Skills", en: "Skills", hash: "#skills", icon: GoStack },
  { de: "Projekte", en: "Projects", hash: "#projects", icon: GoProject },
  { de: "Über mich", en: "About me", hash: "#about-me", icon: GoPerson },
  { de: "Kontakt", en: "Contact", hash: "#contact", icon: GoMail },
] as const;

export const FooterLinks = [
  { de: "Impressum", en: "Imprint", hash: "#imprint", data: <Imprint /> },
  { de: "Datenschutz", en: "Privacy", hash: "#privacy", data: <Privacy /> },
] as const;

export const sideBarRightMail = {
  link: "mailto:reddpg@gmail.com",
  text: "prayasg791@gmail.com",
} as const;

export const sideBarLeftSocials = [
  {
    link: "https://www.linkedin.com/in/prayas-gupta-40a7b3316/",
    icon: FiLinkedin,
    altimgname: "linkedin",
  },
  {
    link: "https://github.com/prayasg791",
    icon: FiGithub,
    altimgname: "github",
  },
  {
    link: "mailto:prayasg791@gmail.com",
    icon: FiMail,
    altimgname: "mail",
  },
] as const;

export const quotesData = [
  {
    de: '"Es ist überhaupt nicht wichtig, es beim ersten Mal richtig zu machen. Es ist entscheidend, es beim letzten Mal richtig zu machen."',
    en: `#Building-in-Public`,
    author: "",
  },
  {
    de: '"Das Web ist wie eine Leinwand und der Code ist die Farbe. Erschaffe dein Meisterwerk."',
    en: `"The web is like a canvas, and code is the paint. Create your masterpiece."`,
  },
] as const;

export const aboutMeData = {
  title: "Über mich",
  title_EN: "About me",
  description: "Ein paar Codeschnippsel über mich",
  description_EN: "A few code snippets about me",
paragraphs_DE: [
  {
    title: "Über mich",
    description:
      "Ich bin IT-Student und begeistere mich für Softwareentwicklung und künstliche Intelligenz. Ich entwickle gerne praktische Anwendungen und beschäftige mich mit modernen Webtechnologien und den Möglichkeiten von KI.",
    icon: aboutmeicon,
  },
  {
    title: "Neben dem Programmieren",
    description:
      "Wenn ich nicht programmiere, erkunde ich gerne neue Technologien, lerne, wie verschiedene Systeme funktionieren, und experimentiere mit eigenen Ideen und Projekten.",
    icon: hobbiesicon,
  },
  {
    title: "KI & Innovation",
    description:
      "Besonders interessiere ich mich für Generative AI, LLMs, RAG, LangChain und AI Agents. Ich arbeite daran, KI mit moderner Webentwicklung zu verbinden und praktische KI-Anwendungen zu entwickeln.",
    icon: medalicon,
  },
  {
    title: "Lernen & Teilen",
    description:
      "Ich lerne kontinuierlich durch eigene Projekte, DSA-Probleme und das Erkunden neuer Technologien. Dabei teile ich gerne meine Erfahrungen und Erkenntnisse mit anderen Entwicklern.",
    icon: blogsicon,
  },
],
paragraphs_EN: [
  {
    title: "About Me",
    description:
      "I'm an undergraduate IT student passionate about building practical software and exploring the possibilities of AI. I enjoy turning ideas into real-world applications using modern web technologies and continuously learning along the way.",
    icon: aboutmeicon,
  },
  {
    title: "Beyond Code",
    description:
      "When I'm away from coding, I enjoy exploring new technologies, learning about how systems work, and experimenting with ideas that turn into side projects. I'm always curious about what I can build next.",
    icon: hobbiesicon,
  },
  {
    title: "Building with AI",
    description:
      "I'm particularly interested in Generative AI, LLMs, RAG, LangChain, and AI agents. I've been building AI-powered applications that combine modern web development with intelligent automation.",
    icon: medalicon,
  },
  {
    title: "Learning & Sharing",
    description:
      "I regularly learn by building projects, solving DSA problems, and exploring new technologies. I also enjoy sharing what I learn with other developers and documenting my journey along the way.",
    icon: blogsicon,
  },
],
};

export const contactData = {
  title: {
    de: "Kontakt",
    en: "Contact",
  },
  description: {
    de: "Schreib mir eine Nachricht und ich melde mich bei dir.",
    en: "Write me a message and I will get back to you.",
  },
  inputfields: [
    {
      name: "name",
      placeholder: {
        de: "Dein Name",
        en: "Your Name",
      },
      type: "text",
      validation: {
        de: "Bitte gebe deinen Namen ein",
        en: "Please fill in your name",
      },
      pattern: "{2}",
    },
    {
      name: "email",
      placeholder: {
        de: "Deine E-Mail Adresse",
        en: "Your E-Mail",
      },
      type: "email",
      validation: {
        de: "Bitte gebe deine Email ein",
        en: "Please fill in your email",
      },
      pattern: "[@]{4}",
    },
    {
      name: "subject",
      placeholder: {
        de: "Deine Betreff",
        en: "Your Subject",
      },
      type: "text",
      validation: {
        de: "Bitte gebe einen Betreff ein",
        en: "Please fill in your subject",
      },
      pattern: "{10}",
    },
  ],
  textarea: {
    placeholder: {
      de: "Deine Nachricht",
      en: "Your Message",
    },
    name: "message",
    rows: 10,
    validation: {
      de: "Bitte gebe deine Nachricht ein",
      en: "Please fill in your message",
    },
    pattern: "{10}",
  },
  button: {
    value: {
      de: "Absenden",
      en: "Send",
    },
  },
  icon: FiMail,
  iconcolor: "#FFFFFF",
  colors: {
    main: "main-btn",
    second: "secondary-btn",
    icon: "white",
  },
  privacyOptIn: {
    checkbox: {
      de: "Ich stimme zu, dass Zemerik meine personenbezogenen Daten (Name und E-Mail-Adresse) verwenden darf, um mit mir Kontakt aufzunehmen.",
      en: "I agree that Prayas may use my personal data (name and e-mail address) to contact me.",
    },
    description: {
      de: "Durch Übermittlung dieser Anfrage bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben",
      en: "By submitting this request, you acknowledge that you have read the Private Policy",
    },
  },
} as const;

export const toastMessages = {
  loadingProject: {
    de: "🦄 Die Live Demo wird gleich geöffnet. Server werden gestartet...",
    en: "🦄 The live demo will open shortly. Starting servers...",
  },
  successEmailSent: {
    de: "🦄 Vielen Dank für deine Email. Ich werde mich schnellstmöglich bei dir melden",
    en: "🦄 Thank you for your email. I will get back to you as soon as possible",
  },
  failedEmailSent: {
    de: "🦄 Leider hat der Versand deiner Email nicht geklappt. Bitte versuche es später noch einmal",
    en: "🦄 Unfortunately the sending of your email did not work. Please try again later or email on zemerkikY@gmail.com",
  },
  failedValidationName: {
    de: "Bitte gebe deinen Namen ein",
    en: "Please fill in your name",
  },
} as const;

export const buttonLabels = {
  language: {
    de: "DE",
    en: "EN",
  },
} as const;

export const directionStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginRight: "4rem",
  },
  "outer-left-to-inner-right": {
    marginLeft: "4rem",
    transform: "scaleX(-1)",
  },
  "inner-right-to-middle": {
    width: "100%",
    transform: "scaleY(1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  "inner-left-to-middle": {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  "middle-to-inner-right": {
    width: "100%",
    transform: "scale(1,-1)",
  },
  "middle-to-inner-left": {
    width: "100%",
    transform: "scale(-1,-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  middle: {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
};

export const heightStyles: Record<string, { heights: [string, string] }> = {
  small: {
    heights: ["25rem", "15rem"],
  },
  middle: {
    heights: ["35rem", "25rem"],
  },
  large: {
    heights: ["45rem", "35rem"],
  },
  extraLarge: {
    heights: ["55rem", "45rem"],
  },
};

export const spaceStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginTop: "-6rem",
    width: "100%",
  },
  "outer-left-to-inner-right": {
    marginTop: "-6rem",
    width: "100%",
  },
  "inner-right-to-middle": {
    marginTop: "-20rem",
    width: "50%",
    zIndex: "-10",
  },
  "inner-left-to-middle": {
    marginTop: "-10rem",
    width: "50%",
    zIndex: "-10",
  },
  "middle-to-inner-right": {
    width: "75%",
  },
  "middle-to-inner-left": {
    marginTop: "-2.5rem",
    width: "50%",
  },
  middle: {
    marginTop: "-2.5rem",
    width: "0%",
    display: "none",
  },
};

export const widthStyles: Record<string, { widths: [string, string] }> = {
  "outer-right-to-inner-left": {
    widths: ["74.45%", "74.45%"],
  },
  "outer-left-to-inner-right": {
    widths: ["75%", "75%"],
  },
  "inner-right-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "inner-left-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "middle-to-inner-right": {
    widths: ["33.4%", "50.03%"],
  },
  "middle-to-inner-left": {
    widths: ["50.1%", "49%"],
  },
  middle: {
    widths: ["0%", "0%"],
  },
};
