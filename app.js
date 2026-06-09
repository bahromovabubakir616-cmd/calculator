function kalkulator(a, b, amal) {
  switch (amal) {
    case "+":
      console.log(a + b);
      break;

    case "-":
      console.log(a - b);
      break;

    case "*":
      console.log(a * b);
      break;

    case "/":
      console.log(a / b);
      break;

    default:
      console.log("Noto'g'ri amal!");
  }
}

kalkulator(10, 5, "*");
