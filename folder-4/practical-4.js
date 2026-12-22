const nameInput = document.getElementById("studentName");
const marksInputs = [...document.querySelectorAll(".mark")];
const errorMessage = document.getElementById("errorMessage");

document.getElementById("calculateButton").addEventListener("click", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const marks = marksInputs.map((input) => Number(input.value));

  if (!name) {
    errorMessage.textContent = "Please enter the student's name.";
    nameInput.focus();
    return;
  }

  if (marks.some((mark) => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    errorMessage.textContent = "All marks must be numbers between 0 and 100.";
    return;
  }

  errorMessage.textContent = "";
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / marks.length;
  let grade;

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";
  else grade = "F";

  document.getElementById("resultName").textContent = name;
  document.getElementById("total").textContent = `${total} / 500`;
  document.getElementById("percentage").textContent = `${percentage.toFixed(2)}%`;
  document.getElementById("grade").textContent = grade;
});
