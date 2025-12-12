let startTime = 0;
let elapsed = 0;
let timer = null;

function startTimer() {
  if (timer) return; // already running
  startTime = Date.now() - elapsed;
  timer = setInterval(() => {
    elapsed = Date.now() - startTime;
    document.getElementById("display").textContent = formatTime(elapsed);
  }, 10);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  document.getElementById("display").textContent = "00:00:00.000";
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (!timer) return;
  const li = document.createElement("li");
  li.textContent = formatTime(elapsed);
  document.getElementById("laps").appendChild(li);
}

function formatTime(ms) {
  let hours = Math.floor(ms / 3600000);
  let minutes = Math.floor((ms % 3600000) / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(3, "0")
  );
}
