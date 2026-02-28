const bmiForm = document.querySelector("#bmiForm");
const resultElement = document.querySelector("#result");

bmiForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.querySelector("#fname").value.trim();
  const weight = parseFloat(document.querySelector("#weight").value);
  const height = parseFloat(document.querySelector("#height").value);

  // Validation
  if (!name || !weight || !height) {
    showResult("❌ Please fill all fields properly.", "red");
    return;
  }

  if (height <= 0 || weight <= 0) {
    showResult("❌ Height and Weight must be positive values.", "red");
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters ** 2)).toFixed(2);

  let category = "";
  let color = "";
  let advice = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#3498db";
    advice = "Consider a balanced diet and strength training.";
  } 
  else if (bmi < 25) {
    category = "Normal weight";
    color = "#2ecc71";
    advice = "Great job! Maintain your healthy lifestyle.";
  } 
  else if (bmi < 30) {
    category = "Overweight";
    color = "#f39c12";
    advice = "Regular exercise and healthy eating are recommended.";
  } 
  else {
    category = "Obese";
    color = "#e74c3c";
    advice = "Consult a healthcare professional for guidance.";
  }

  showResult(
    `👤 ${name}, your BMI is ${bmi} (${category})\n💡 ${advice}`,
    color
  );
});

function showResult(message, color) {
  resultElement.textContent = message;
  resultElement.style.color = color;
}

document.querySelector("#reset").addEventListener("click", function () {
  bmiForm.reset();
  resultElement.textContent = "";
});