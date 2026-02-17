import { LevelData } from './types';
// @ts-ignore
import landingPageUrl from './landingpage.html?url';
// @ts-ignore
import landingPageCode from './landingpage.html?raw';

// @ts-ignore
import calculatorUrl from './Calculator.html?url';
// @ts-ignore
import calculatorCode from './Calculator.html?raw';

// @ts-ignore
import tributeUrl from './Tribute.html?url';
// @ts-ignore
import tributeCode from './Tribute.html?raw';

// @ts-ignore
import todoUrl from './To-do.html?url';
// @ts-ignore
import todoCode from './To-do.html?raw';

export const PORTFOLIO_DATA: LevelData[] = [
  {
    id: "level-1",
    title: "Level 1: Foundation Tasks",
    subtitle: "Basic Web Development Projects",
    color: "from-blue-500 to-cyan-400",
    projects: [
      {
        id: "l1-p1",
        title: "Landing Page (Task 1)",
        description: "A responsive product landing page built with semantic HTML and CSS.",
        image: "https://res.cloudinary.com/dzqlj5iey/image/upload/v1771296513/Screenshot_2026-02-17_081433_cwquwm.png",
        link: landingPageUrl,
        code: landingPageCode,
        tags: ["HTML5", "CSS3", "Design"],
        isExternal: false
      },
      {
        id: "l1-p2",
        title: "Portfolio (Task 2)",
        description: "A personal portfolio website hosted on Vercel.",
        image: "https://res.cloudinary.com/dzqlj5iey/image/upload/v1771296602/Screenshot_2026-02-17_081946_jmaqs1.png",
        link: "https://spandan-portfolio-gilt.vercel.app/",
        tags: ["React", "Vercel", "Portfolio"],
        isExternal: true
      },
      {
        id: "l1-p3",
        title: "Temperature Converter (Task 3)",
        description: "A utility website to convert temperatures between Celsius, Fahrenheit, and Kelvin.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb5umG9HWnyOjsXVKgmPyHx86vjThLqlgpjw&s",
        link: "https://temp-swq9.vercel.app/",
        tags: ["JS Logic", "Utility", "Vercel"],
        isExternal: true
      }
    ]
  },
  {
    id: "level-2",
    title: "Level 2: Interactive Tasks",
    subtitle: "Functional Web Applications",
    color: "from-purple-500 to-pink-500",
    projects: [
      {
        id: "l2-p1",
        title: "Calculator (Task 1)",
        description: "A fully functional calculator with mathematical operations.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCxzSMIlJs7IwRIdpGRULc6KQI-O90uaBgVg&s",
        link: calculatorUrl,
        code: calculatorCode,
        tags: ["JS Logic", "DOM", "Math"],
        isExternal: false
      },
      {
        id: "l2-p2",
        title: "Tribute Page (Task 2)",
        description: "A biographical page dedicated to a historical figure.",
        image: "https://res.cloudinary.com/dzqlj5iey/image/upload/v1771296640/Screenshot_2026-02-17_082013_lsxdlg.png",
        link: tributeUrl,
        code: tributeCode,
        tags: ["Typography", "Layout", "History"],
        isExternal: false
      },
      {
        id: "l2-p3",
        title: "Basic To-Do Webapp (Task 3)",
        description: "A task management application to organize daily activities.",
        image: "https://raw.githubusercontent.com/codedex-io/projects/main/projects/create-a-to-do-list-app-with-html-css-js/finished-todo-list.png",
        link: todoUrl,
        code: todoCode,
        tags: ["CRUD", "LocalStorage", "Productivity"],
        isExternal: false
      },
      {
        id: "l2-p4",
        title: "Login Auth Page (Task 4)",
        description: "Secure login and authentication interface hosted on Vercel.",
        image: "https://www.loginradius.com/assets/blog/identity/what-is-login-authentication/login-authentication.webp",
        link: "https://login-rosy-two.vercel.app/",
        tags: ["Authentication", "Forms", "Security"],
        isExternal: true
      }
    ]
  },
  {
    id: "level-3",
    title: "Level 3: Advanced Projects",
    subtitle: "Full Stack Development",
    color: "from-amber-400 to-orange-600",
    projects: [
      {
        id: "l3-p1",
        title: "Pizza Delivery Application",
        description: "A comprehensive food delivery application with menu selection and order tracking.",
        image: "https://content.jdmagicbox.com/v2/comp/mumbai/c2/022pxx22.xx22.140701152423.t6c2/catalogue/super-pizza-vangani-mumbai-pizza-outlets-4doyfat.jpg",
        link: "https://pizza-stack-iota.vercel.app/",
        tags: ["Full Stack", "Database", "eCommerce"],
        isExternal: true
      }
    ]
  }
];