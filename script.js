AOS.init({
  duration: 1000,
  once: true
});

const projects = [
  {
    title: "Student Performance Analysis",
    tools: "Excel, SQL",
    desc: "Identified performance trends and weak areas using dashboards and SQL queries."
  },
  {
    title: "Sales Data Analysis",
    tools: "Excel",
    desc: "Analyzed monthly sales to uncover revenue patterns and top products."
  },
  {
    title: "Attendance & Dropout Study",
    tools: "Excel, SQL",
    desc: "Correlation analysis between attendance and academic performance."
  }
];

const projectList = document.getElementById("project-list");

projects.forEach(p => {
  const div = document.createElement("div");
  div.className = "project";
  div.setAttribute("data-aos", "fade-up");
  div.innerHTML = `
    <h3>${p.title}</h3>
    <p><strong>Tools:</strong> ${p.tools}</p>
    <p>${p.desc}</p>
  `;
  projectList.appendChild(div);
});
