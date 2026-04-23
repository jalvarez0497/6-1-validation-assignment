function validateComparison(value1, value2) {
  if (value1 === "" || isNaN(value1) || value1.toString().includes("/")) {
    return "Please enter a number in Value 1";
  }

  if (value2 === "" || isNaN(value2) || value2.toString().includes("/")) {
    return "Please enter a number in Value 2";
  }

  const num1 = Number(value1);
  const num2 = Number(value2);

  if (num1 === num2) {
    return "The amounts are equal";
  }

  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

module.exports = validateComparison;