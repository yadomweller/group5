function calculateWage() {
  // Get input values
  const hoursWorked = parseFloat(document.getElementById('hours').value);
  const hourlyRate = parseFloat(document.getElementById('rate').value);

  // Check if input values are valid
  if (isNaN(hoursWorked) || isNaN(hourlyRate) || hoursWorked < 0 || hourlyRate < 0 || hourlyRate < 1) {
    document.getElementById('result').textContent = 'Error: Invalid input.';
    return;
  }

  // Calculate total wage
  let totalWage = hoursWorked * hourlyRate;

  // Display result without deductions
  document.getElementById('result').textContent = totalWage.toFixed(2);
}

function calculateDeductions() {
  // Get input value
  const wage = parseFloat(document.getElementById('wage').value);

  // Check if input value is valid
  if (isNaN(wage) || wage < 0) {
    document.getElementById('resultDeducted').textContent = 'Error: Invalid input.';
    return;
  }

  // Calculate deductions
  const tax = wage * 0.1;


  // Apply deductions
  const deductedWage = wage - tax;

  // Display result with deductions
  document.getElementById('resultDeducted').textContent = deductedWage.toFixed(2);
}