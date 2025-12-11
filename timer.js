let timer = null;
let timeLeft = 0;
let isRunning = false;

function UpdateTimerDisplay() {
  const timerElement = document.getElementById("timerDisplay");
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerElement.textContent = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}

function StartTimer(duration) {
  if (isRunning) return;
  timeLeft = duration;
  isRunning = true;
  UpdateTimerDisplay();
  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      isRunning = false;
    } else {
      timeLeft--;
      UpdateTimerDisplay();
    }
  }, 1000);
}

function PauseTimer() {
  if (!isRunning) return;
  clearInterval(timer);
  isRunning = false;
}

function ResetTimer() {
  clearInterval(timer);
  timeLeft = 0;
  isRunning = false;
  UpdateTimerDisplay();
}
