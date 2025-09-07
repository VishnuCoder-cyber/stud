// Fake student data
const students = ["Alice", "Bob", "Charlie", "David"];
let attendance = {};

// Login function
function login() {
  const role = document.getElementById("role").value;
  const username = document.getElementById("username").value;

  if (!username) {
    alert("Please enter your name!");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("role", role);

  if (role === "faculty") {
    window.location.href = "faculty.html";
  } else {
    window.location.href = "student.html";
  }
}

// Faculty page logic
if (window.location.pathname.includes("faculty.html")) {
  const list = document.getElementById("studentList");
  students.forEach(name => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${name}</td>
      <td><input type="checkbox" id="${name}"></td>
    `;
    list.appendChild(row);
  });

  document.getElementById("attendanceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    students.forEach(name => {
      attendance[name] = document.getElementById(name).checked ? "Present" : "Absent";
    });
    localStorage.setItem("attendance", JSON.stringify(attendance));
    document.getElementById("statusMsg").innerText = "Attendance Submitted Successfully!";
  });
}

// Student page logic
if (window.location.pathname.includes("student.html")) {
  const username = localStorage.getItem("username");
  document.getElementById("studentName").innerText = username;

  const savedAttendance = JSON.parse(localStorage.getItem("attendance")) || {};
  document.getElementById("attendanceStatus").innerText =
    savedAttendance[username] || "Not Marked";
}
