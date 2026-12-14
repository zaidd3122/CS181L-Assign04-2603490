// Get the button and listen for a click.
document.getElementById("checkBtn").addEventListener("click", function () {
  // Read the values entered by the student.
  const studentName = document.getElementById("studentName").value.trim();
  const password = document.getElementById("passwordInput").value;
  const resultMessage = document.getElementById("resultMessage");

  // Check whether either input is empty.
  if (studentName === "" || password === "") {
    resultMessage.textContent = "Please enter both your name and a password.";
    resultMessage.style.color = "red";
  } else if (password.length < 8) {
    // Passwords shorter than 8 characters are weak for this assignment.
    resultMessage.textContent = "Weak Password: Use at least 8 characters.";
    resultMessage.style.color = "orangered";
  } else {
    // A password with 8 or more characters passes this basic check.
    resultMessage.textContent = "Strong Password! Good job, " + studentName + ".";
    resultMessage.style.color = "green";
  }
});
