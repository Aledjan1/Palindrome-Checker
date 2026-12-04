const textInput = document.querySelector("#text-input");
const errorMessage = document.querySelector("#error-message");
const checkBtn = document.querySelector("#check-btn");
const resultMessage = document.querySelector("#result-message");
const resultBox = document.querySelector("#result");
const resetBtn = document.querySelector("#reset-btn");
const checkedText = document.querySelector("#checked-text");

checkBtn.addEventListener("click", function () {
  const text = textInput.value.replaceAll(" ", "").toLowerCase();
  textInput.classList.remove("error");
  errorMessage.textContent = "";

  let isValid = true;

  if (text === "") {
    textInput.classList.add("error");
    errorMessage.textContent = "Please enter your text.";
    isValid = false;
  }
  if (isValid === false) {
    return;
  }

  let reversed = "";
  for (const letter of text) {
    reversed = letter + reversed;
  }

  resultBox.classList.remove("success", "failure");
  checkedText.textContent = textInput.value;

  if (text === reversed) {
    resultMessage.textContent = "It's a palindrome!";
    resultBox.classList.add("success");
  } else {
    resultMessage.textContent = "Not a palindrome!";
    resultBox.classList.add("failure");
  }
});

resetBtn.addEventListener("click", function () {
  textInput.classList.remove("error");
  errorMessage.textContent = "";
  textInput.value = "";
  checkedText.textContent = "";
  resultBox.classList.remove("success", "failure");
  resultMessage.textContent = "Your result will appear here.";
});

textInput.addEventListener("input", function () {
  textInput.classList.remove("error");
  errorMessage.textContent = "";
});
