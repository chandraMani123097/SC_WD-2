// Variables to store time values
let milliseconds = 0;
let seconds = 0;
let minutes = 0;

// Variables to control the stopwatch
let interval = null;
let isRunning = false;

// Get display elements
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const millisecondsElement = document.getElementById("milliseconds");

// Get buttons
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

// Get lap list
const lapList = document.getElementById("lapList");

// Function to update the timer display
function updateDisplay() {
  millisecondsElement.textContent = milliseconds.toString().padStart(2, "0");
  secondsElement.textContent = seconds.toString().padStart(2, "0");
  minutesElement.textContent = minutes.toString().padStart(2, "0");
}

// Function to start the stopwatch
function startStopwatch() {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      milliseconds += 10;

      if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;

        if (seconds === 60) {
          seconds = 0;
          minutes++;
        }
      }

      updateDisplay();
    }, 10);

    // Update button states
    startBtn.disabled = true;
    pauseBtn.disabled = false;

    // Add animation to time display
    const timeDisplay = document.querySelector(".time-display");
    timeDisplay.classList.add("pulse");
  }
}

// Function to pause the stopwatch
function pauseStopwatch() {
  if (isRunning) {
    clearInterval(interval);
    isRunning = false;

    // Update button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;

    // Remove animation from time display
    const timeDisplay = document.querySelector(".time-display");
    timeDisplay.classList.remove("pulse");
  }
}

// Function to reset the stopwatch
function resetStopwatch() {
  pauseStopwatch();

  // Reset time values
  milliseconds = 0;
  seconds = 0;
  minutes = 0;

  // Update display
  updateDisplay();

  // Clear lap times
  lapList.innerHTML = "";
}

// Function to record lap time
function recordLap() {
  if (isRunning) {
    // Create new list item for lap time
    const lapItem = document.createElement("li");

    // Format lap time
    const lapTime = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds
      .toString()
      .padStart(3, "0")
      .slice(0, 2)}`;

    // Add lap number and time to the list item
    const lapNumber = lapList.childElementCount + 1;
    lapItem.innerHTML = `<span>Lap ${lapNumber}</span><span>${lapTime}</span>`;

    // Add to the list
    lapList.prepend(lapItem);
  }
}

// Add event listeners to buttons
startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);

// Initialize display
updateDisplay();
