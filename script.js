
"use strict";

lucide.createIcons();

const titles = {
  dashboard: ["Welcome back, Aryan! 👋", "Here's your student success overview."],
  skills: ["Skill Analysis", "Understand your technical strengths."],
  academics: ["Academic Performance", "Your academic journey at a glance."],
  projects: ["Project Readiness", "Track your practical development."],
  interview: ["Interview Preparation", "Get ready for your next opportunity."],
  career: ["Career Readiness", "Measure your professional growth."],
  recommendations: ["AI Recommendations ✨", "Your personalized growth roadmap."]
};

function showPage(page, element) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  document.getElementById(page).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  if (element) {
    element.classList.add("active");
  } else {
    document.querySelectorAll(".nav-item").forEach(item => {
      if (item.getAttribute("onclick")?.includes("'" + page + "'")) {
        item.classList.add("active");
      }
    });
  }

  document.getElementById("pageTitle").innerText = titles[page][0];
  document.getElementById("pageSubtitle").innerText = titles[page][1];

  document.getElementById("sidebar").classList.remove("show");

  if (page === "academics") {
    setTimeout(() => {
      if (!window.academicChart) createAcademicChart();
    }, 100);
  }
}

function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("show");
}

function addProject() {
  const name = prompt("Enter project name:");

  if (!name || !name.trim()) return;

  const card = document.createElement("div");
  card.className = "card info-card";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = "New Project";

  const heading = document.createElement("h3");
  heading.textContent = name.trim();

  const description = document.createElement("p");
  description.textContent = "New project added to your portfolio.";

  card.append(tag, heading, description);

  document.getElementById("projectList").appendChild(card);
}

function evaluateAnswer() {
  const answer = document.getElementById("answer").value.trim();
  const feedback = document.getElementById("feedback");

  if (answer.length < 30) {
    feedback.innerText = "Please write a more detailed answer before evaluating.";
    return;
  }

  const words = answer.split(/\s+/).length;

  feedback.innerText =
    "Practice feedback (basic frontend demo): Your response contains " +
    words +
    " words. Include your education, technical skills, key projects and career goals. This is a sample evaluation, not an AI-generated score.";
}

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "#aab5c8",
        font: { family: "Inter", size: 11 }
      }
    }
  }
};

// PERFORMANCE CHART
new Chart(document.getElementById("performanceChart"), {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Performance",
        data: [50, 58, 55, 68, 73, 85],
        borderColor: "#9271ff",
        backgroundColor: "rgba(146,113,255,.12)",
        fill: true,
        tension: .4
      },
      {
        label: "Skills",
        data: [40, 48, 60, 58, 72, 82],
        borderColor: "#36d6a0",
        tension: .4
      }
    ]
  },
  options: {
    ...commonOptions,
    scales: {
      x: {
        ticks: { color: "#8995ab" },
        grid: { color: "#263247" }
      },
      y: {
        min: 0,
        max: 100,
        ticks: { color: "#8995ab" },
        grid: { color: "#263247" }
      }
    }
  }
});

// SKILL CHART
new Chart(document.getElementById("skillChart"), {
  type: "doughnut",
  data: {
    labels: ["Frontend", "Backend", "Database", "Programming", "DSA"],
    datasets: [{
      data: [90, 76, 80, 72, 65],
      backgroundColor: [
        "#9271ff",
        "#5798ff",
        "#36d6a0",
        "#f2b45d",
        "#e77bba"
      ],
      borderWidth: 0
    }]
  },
  options: {
    ...commonOptions,
    cutout: "70%"
  }
});

// ACADEMIC CHART
function createAcademicChart() {
  const canvas = document.getElementById("academicChart");

  window.academicChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["Java", "DBMS", "Python", "DSA", "OS", "Web Dev"],
      datasets: [{
        label: "Marks (%)",
        data: [88, 85, 78, 72, 90, 92],
        backgroundColor: [
          "#9271ff",
          "#5798ff",
          "#36d6a0",
          "#e77bba",
          "#f2b45d",
          "#6c9fff"
        ],
        borderRadius: 6
      }]
    },
    options: {
      ...commonOptions,
      scales: {
        x: {
          ticks: { color: "#8995ab" },
          grid: { display: false }
        },
        y: {
          min: 0,
          max: 100,
          ticks: { color: "#8995ab" },
          grid: { color: "#263247" }
        }
      }
    }
  });
}
