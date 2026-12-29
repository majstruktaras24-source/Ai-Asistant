const form = document.querySelector("#question-form");
const questionInput = document.querySelector("#question");
const answerButton = document.querySelector("#answer-button");
const status = document.querySelector("#status");
const answerText = document.querySelector("#answer");
const answerImage = document.querySelector("#answer-image");

const API_URL = "https://yesno.wtf/api";

async function fetchAnswer() {
  answerButton.disabled = true;
  status.className = "status";
  status.textContent = "Asking the universe...";
  answerText.textContent = "";
  answerImage.hidden = true;
  answerImage.removeAttribute("src");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    status.textContent = `The answer to "${questionInput.value.trim()}":`;
    answerText.textContent = data.answer;
    answerText.style.color =
      data.answer === "yes" ? "#7ee2a8" : data.answer === "no" ? "#ff9e9e" : "#ffd166";

    if (data.image) {
      answerImage.src = data.image;
      answerImage.alt = `Animated response for ${data.answer}`;
      answerImage.hidden = false;
    }
  } catch (error) {
    status.className = "status error";
    status.textContent = "Could not reach the API. Please try again.";
    answerText.textContent = "";
    console.error(error);
  } finally {
    answerButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = questionInput.value.trim();
  if (!question) {
    questionInput.focus();
    return;
  }

  fetchAnswer();
});
