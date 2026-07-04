import project from "../../assets/projects/project.png";
const projects = [
  {
    id: 1,
    title: "Engineering App",
   image: project,
    client: "Private Client",
    category: "React Native",
    year: "2025",
    description:
      "Mobile platform to hire verified engineers and technical experts with authentication, project posting, engineer profiles and real-time chat.",
    tech: [
      "React Native",
      "REST API",
      "Redux",
      "Firebase"
    ],
    live: "#",
    github: "#"
  },

  {
    id: 2,
    title: "SFAS App",
    image: "/projects/sfas.jpg",
    client: "Healthcare",
    category: "Medical",
    year: "2025",
    description:
      "Doctor appointment booking application with authentication, scheduling, doctor profiles and secure in-app messaging.",
    tech: [
      "React Native",
      "Axios",
      "REST API"
    ],
    live: "#",
    github: "#"
  },

  {
    id: 3,
    title: "Skilled Man",
    image: "/projects/skilledman.jpg",
    client: "Commercial",
    category: "Services",
    year: "2025",
    description:
      "Worker hiring platform allowing users to hire electricians, plumbers and repair experts with chat and authentication.",
    tech: [
      "React Native",
      "Firebase"
    ],
    live:"https://play.google.com/store/apps/details?id=com.newskilledman",
    github:"#"
  },

  {
    id:4,
    title:"My Bahria",
    image:"/projects/bahria.jpg",
    client:"Real Estate",
    category:"Property",
    year:"2025",
    description:
    "Real estate application with property search, Google Maps integration and advanced filters.",
    tech:[
      "React Native",
      "Google Maps API"
    ],
    live:"https://play.google.com/store/apps/details?id=com.bahriaapp",
    github:"#"
  },

  {
    id:5,
    title:"Food Delivery",
    image:"/projects/food.jpg",
    client:"Personal",
    category:"Food",
    year:"2024",
    description:
    "Food ordering application featuring smart filters, ordering and live delivery tracking.",
    tech:[
      "React Native",
      "Redux"
    ],
    live:"#",
    github:"#"
  },

  {
    id:6,
    title:"Green Harvest",
    image:"/projects/green.jpg",
    client:"University",
    category:"Final Year Project",
    year:"2023",
    description:
    "Online platform connecting farmers and buyers for ordering organic produce.",
    tech:[
      "HTML",
      "CSS",
      "JavaScript",
      "PHP"
    ],
    live:"#",
    github:"#"
  },

  {
    id:7,
    title:"Car Parking Database",
    image:"/projects/parking.jpg",
    client:"University",
    category:"Database",
    year:"2023",
    description:
    "Parking record management system with searching, reporting and SQL database integration.",
    tech:[
      "PHP",
      "MySQL"
    ],
    live:"#",
    github:"#"
  }

];

export default projects;