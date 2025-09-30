let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval = null;
let isRunning = false;
let lapCount = 0;

function start() {
    if (!isRunning) {
        isRunning = true;
        interval = setInterval(updateTime, 10);
    }
}

function stop() {
    if (isRunning) {
        isRunning = false;
        clearInterval(interval);
    }
}

function reset() {
    stop();
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapCount = 0;
    updateDisplay();
    document.getElementById('lapTimes').innerHTML = '';
}

function updateTime() {
    milliseconds += 10;
    
    if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
    }
    
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
    
    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }
    
    updateDisplay();
}

function updateDisplay() {
    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');
    const ms = String(milliseconds).padStart(3, '0');
    
    document.getElementById('display').innerHTML = 
        `${h}:${m}:${s}<span class="milliseconds">.${ms}</span>`;
}

function recordLap() {
    if (isRunning || hours > 0 || minutes > 0 || seconds > 0 || milliseconds > 0) {
        lapCount++;
        const h = String(hours).padStart(2, '0');
        const m = String(minutes).padStart(2, '0');
        const s = String(seconds).padStart(2, '0');
        const ms = String(milliseconds).padStart(3, '0');
        
        const lapTime = `${h}:${m}:${s}.${ms}`;
        const lapTimesDiv = document.getElementById('lapTimes');
        
        if (lapCount === 1) {
            lapTimesDiv.innerHTML = '<h3>Lap Times</h3>';
        }
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${lapCount}</span>
            <span>${lapTime}</span>
        `;
        
        lapTimesDiv.appendChild(lapItem);
        lapTimesDiv.scrollTop = lapTimesDiv.scrollHeight;
    }
}

function toggleTheme() {
    document.body.classList.toggle('light-theme');
}