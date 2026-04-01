const formArea = document.getElementById("formArea");
const form = document.getElementById("inputForm");
const errorMessage = document.getElementById("errorMessage");
const mainCounter = document.getElementById("mainCounter");

const mainCounterTitle = document.getElementById("mainCounterTitle");
const timeElements = document.querySelectorAll("span");
const resetBtn = document.getElementById("resetBtn");

const complete = document.getElementById("complete");
const completeInfo = document.getElementById("completeInfo");
const completeBtn = document.getElementById("completeBtn");

const dateInput = document.getElementById("counterDate");

let countdownValue = 0;
let countdownActive;

const second = 1000,
  minute = second * 60,
  hour = minute * 60,
  day = hour * 24;

let title = "";
let date = "";

let today = new Date().toISOString().split("T")[0];
console.log(today);

dateInput.setAttribute("min", today);
const updateDom = () => {
  clearInterval(countdownActive);

  countdownActive = setInterval(() => {
    let now = new Date().getTime();
    let distance = countdownValue - now;

    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    if (distance <= 0) {
      mainCounter.classList.add("hidden");
      formArea.classList.add("hidden");
      complete.classList.remove("hidden");
      clearInterval(countdownActive);
      completeInfo.textContent = `${title} is finished on ${date}`;
    } else {
      timeElements[0].textContent = `${days < 10 ? "0" + days : days}`;
      timeElements[1].textContent = `${hours < 10 ? "0" + hours : hours}`;
      timeElements[2].textContent = `${minutes < 10 ? "0" + minutes : minutes}`;
      timeElements[3].textContent = `${seconds < 10 ? "0" + seconds : seconds}`;
      mainCounterTitle.textContent = title;
      mainCounter.classList.remove("hidden");
      formArea.classList.add("hidden");
    }
  }, 1000);
};

const updateCountdown = (e) => {
  e.preventDefault();
  title = e.target["counterTitle"].value;
  date = e.target["counterDate"].value;

  if (title.trim() === "" || date === "") {
    errorMessage.innerText = `Please enter both inputs`;
  } else {
    errorMessage.innerText = ``;
    countdownValue = new Date(date).getTime();
    updateDom();
  }

  const savedCountdown = {
    title: title,
    date: date,
  };

  localStorage.setItem("countdown", JSON.stringify(savedCountdown));
};

// reset button
const reset = () => {
  localStorage.removeItem("countdown");
  mainCounter.classList.add("hidden");
  complete.classList.add("hidden");
  clearInterval(countdownActive);
  title = "";
  date = "";
  formArea.classList.remove("hidden");
  form.reset();
};

const restoreCountdown = () => {
  if (localStorage.getItem("countdown")) {
    formArea.classList.add("hidden");
    let countdownData = JSON.parse(localStorage.getItem("countdown"));
    title = countdownData.title;
    date = countdownData.date;
    countdownValue = new Date(date).getTime();
    updateDom();
  }
};

// submit form
form.addEventListener("submit", updateCountdown);
resetBtn.addEventListener("click", reset);
completeBtn.addEventListener("click", reset);

restoreCountdown();
