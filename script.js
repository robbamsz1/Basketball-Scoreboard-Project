
let countHome = 0;
let homeFouls = 0;
let homePasses = 0;
let homeScore = document.getElementById("home-score");
let homeFoulsDisplay = document.getElementById("home-fouls-display");
let homePassesDisplay = document.getElementById("home-passes-display");
let countGuest = 0;
let guestFouls = 0;
let guestPasses = 0;
let guestScore = document.getElementById("guest-score");
let guestFoulsDisplay = document.getElementById("guest-fouls-display");
let guestPassesDisplay = document.getElementById("guest-passes-display");
let timerDisplay = document.getElementById("timer");

// time variables
let timerSeconds = 0;
let timerInterval = null;
let timerRunning = false;

function incrementHome(points) {
    countHome += points;
    homeScore.textContent = formatNumber(countHome);
    checkLeader();
}

function incrementHomeFouls() {
    homeFouls += 1;
    homeFoulsDisplay.textContent = formatNumber(homeFouls);
}

function incrementHomePasses() {
    homePasses += 1;
    homePassesDisplay.textContent = formatNumber(homePasses);
}

function incrementGuest(points) {
    countGuest += points;
    guestScore.textContent = formatNumber(countGuest);
    checkLeader();
}

function incrementGuestFouls() {
    guestFouls += 1;
    guestFoulsDisplay.textContent = formatNumber(guestFouls);
}

function incrementGuestPasses() {
    guestPasses += 1;
    guestPassesDisplay.textContent = formatNumber(guestPasses);
}

function checkLeader() {
    homeScore.classList.remove("leader");
    guestScore.classList.remove("leader");
    if (countHome > countGuest) {
        homeScore.classList.add("leader");
    } else if (countGuest > countHome) {
        guestScore.classList.add("leader");
    }
}


// Formatting functions
function formatNumber(num) {
    return num < 10 ? "0" + num : num.toString();
}

function formatTime(totalSeconds) {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    return formatNumber(minutes) + ":" + formatNumber(seconds);
}

function updateTimer (){
    console.log("updateTimer called! timerSeconds:", timerSeconds);
    timerSeconds ++;
    let formattedTime = formatTime(timerSeconds);
    console.log("formatted time:", formattedTime);
    timerDisplay.textContent = formatTime(timerSeconds);
    console.log("display updated to:", timerDisplay.textContent);
}

console.log("JavaScript loaded!");

function toggleTimer() {
    console.log("Button clicked!");
    console.log("timerRunning:", timerRunning);
    console.log("timerInterval:", timerInterval);
    if (timerRunning) {
        console.log("Pausing timer");
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
    } else {
        console.log("starting timer");
        timerInterval = setInterval(updateTimer, 1000);
        console.log("interval id:", timerInterval);
        timerRunning = true;
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerSeconds = 0;
    timerDisplay.textContent = "00:00";
}

function resetGame() {
    countHome = 0;
    homeFouls = 0;
    homePasses = 0;
    countGuest = 0;
    guestFouls = 0;
    guestPasses = 0;

    homeScore.textContent = countHome;
    homeFoulsDisplay.textContent = homeFouls;
    homePassesDisplay.textContent = homePasses;
    guestScore.textContent = countGuest;
    guestFoulsDisplay.textContent = guestFouls;
    guestPassesDisplay.textContent = guestPasses;

    homeScore.classList.remove("leader");
    guestScore.classList.remove("leader");

    resetTimer();
}

