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

let countdownValue = Date;
let countdownActive;

const second = 1000;
const minute = second * 60;
const hour = minute * 60;
const day = hour * 24;

let title = "";
let date = "";

let today = new Date().toISOString().split("T")[0];
console.log(today);

dateInput.setAttribute("min", today);
const updateDom = () => {
  countdownActive = setInterval(() => {
    let now = new Date().getTime();
    let distance = countdownValue - now;

    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    if (distance < 0) {
      mainCounter.classList.add("hidden");
      formArea.classList.add("hidden");
      complete.classList.remove("hidden");
      clearInterval(countdownActive);
      completeInfo.textContent = `${title} is finished on ${date}`;
    } else {
      timeElements[0].textContent = days;
      timeElements[1].textContent = hours;
      timeElements[2].textContent = minutes;
      timeElements[3].textContent = seconds;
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

  const savedCountdown = {
    title: title,
    date: date,
  };

  localStorage.setItem("countdown", JSON.stringify(savedCountdown));

  if (title.trim() === "" || date === "") {
    errorMessage.innerText = `Please enter both inputes`;
  } else {
    countdownValue = new Date(date).getTime();
    updateDom();
  }
};

const reset = () => {
  localStorage.removeItem("countdown");
  mainCounter.classList.add("hidden");
  complete.classList.add("hidden");
  clearInterval(countdownActive);
  title = "";
  date = "";
  formArea.classList.remove("hidden", "block");
  form.reset();
};

const restoreCountdown = () => {
  if (localStorage.getItem("countdown")) {
    form.classList.add("hidden");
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
