let display = document.getElementById("display");
let history = [];

function press(val) {
  display.value += val;
}

function calculate() {
  try {
    let result = eval(display.value);
    history.push(display.value + "=" + result);
    document.getElementById("history").innerHTML = history.join("<br>");
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
}