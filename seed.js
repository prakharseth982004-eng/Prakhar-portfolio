const Project = require("./models/Project");

const projects = [
  {
    title: "CraveKart - Food Delivery App",
    description:
      "Full-stack online food delivery application where users can browse restaurants and menus, add items to a cart and place orders.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/prakharseth982004-eng/CraveKart",
    live: "https://crave-kart-nine.vercel.app/",
    order: 1,
  },
  {
    title: "Barber Booking Application",
    description:
      "Booking platform where customers can view services and reserve barber appointment slots, built with a React frontend and Node.js backend.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/prakharseth982004-eng/barber-booking-app",
    live: "",
    order: 2,
  },
  {
    title: "Library Management System",
    description:
      "Core Java console application to manage books, members and issue/return records, with data stored in a MySQL database.",
    tech: ["Core Java", "OOP", "MySQL", "JDBC"],
    github: "https://github.com/prakharseth982004-eng/library-management-system",
    live: "",
    order: 3,
  },
  {
    title: "Bank Management System",
    description:
      "Core Java application for account creation, deposits, withdrawals and balance checks, backed by a MySQL database.",
    tech: ["Core Java", "OOP", "MySQL", "JDBC"],
    github: "https://github.com/prakharseth982004-eng/bank-management-system",
    live: "",
    order: 4,
  },
];

module.exports = async function seedProjects() {
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(projects);
    console.log("Seeded projects into MongoDB");
  }
};
