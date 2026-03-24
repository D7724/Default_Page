/* ============================================
   Interactive Landing Page - JavaScript
   ============================================ */

// ============================================
// State Management
// ============================================
const state = {
    counter: 0,
    is12Hour: false,
    showSeconds: true,
    todos: ['Welcome to your notes!'],
    theme: 'light'
};

// ============================================
// Clock / Time Functionality
// ============================================
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Format time based on preferences
    let displayHours = hours;
    let ampm = '';

    if (state.is12Hour) {
        ampm = hours >= 12 ? ' PM' : ' AM';
        displayHours = hours % 12 || 12;
    }

    const timeStr = [
        displayHours.toString().padStart(2, '0'),
        minutes.toString().padStart(2, '0'),
        state.showSeconds ? seconds.toString().padStart(2, '0') : '00'
    ].join(':');

    document.getElementById('clock-time').textContent = timeStr + ampm;
    document.getElementById('clock-date').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Initialize clock and update every second
updateClock();
setInterval(updateClock, 1000);

// Clock toggle buttons
document.getElementById('toggle-12h').addEventListener('click', function() {
    state.is12Hour = !state.is12Hour;
    this.textContent = state.is12Hour ? '24h Format' : '12h Format';
    updateClock();
});

document.getElementById('toggle-seconds').addEventListener('click', function() {
    state.showSeconds = !state.showSeconds;
    this.textContent = state.showSeconds ? 'Hide Seconds' : 'Show Seconds';
    updateClock();
});

// ============================================
// Counter Functionality
// ============================================
const counterValueEl = document.getElementById('counter-value');

function updateCounterDisplay() {
    counterValueEl.textContent = state.counter;
    
    // Add animation effect
    counterValueEl.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterValueEl.style.transform = 'scale(1)';
    }, 150);
}

document.getElementById('increment').addEventListener('click', function() {
    state.counter++;
    updateCounterDisplay();
    showMessage(`Count increased to ${state.counter}!`);
});

document.getElementById('decrement').addEventListener('click', function() {
    state.counter--;
    updateCounterDisplay();
    showMessage(`Count decreased to ${state.counter}!`);
});

document.getElementById('reset-counter').addEventListener('click', function() {
    state.counter = 0;
    updateCounterDisplay();
    showMessage('Counter reset to 0!');
});

document.getElementById('random-add').addEventListener('click', function() {
    const randomNum = Math.floor(Math.random() * 10) + 1;
    state.counter += randomNum;
    updateCounterDisplay();
    showMessage(`Added random number: +${randomNum} (Total: ${state.counter})`);
});

// ============================================
// Todo List Functionality
// ============================================
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function renderTodos() {
    todoList.innerHTML = state.todos.map(todo => `
        <li class="todo-item">
            <span>${escapeHtml(todo)}</span>
            <button class="delete-btn" data-delete>×</button>
        </li>
    `).join('');

    // Add delete handlers
    todoList.querySelectorAll('[data-delete]').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            state.todos.splice(index, 1);
            renderTodos();
            showMessage('Note deleted');
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        state.todos.push(text);
        todoInput.value = '';
        renderTodos();
        showMessage('Note added!');
    }
}

document.getElementById('add-todo').addEventListener('click', addTodo);

todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

renderTodos();

// ============================================
// Theme Toggle Functionality
// ============================================
function setTheme(theme) {
    state.theme = theme;
    
    // Update active button states
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === theme) {
            btn.classList.add('active');
        }
    });

    // Apply theme
    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        showMessage('Theme set to system preference');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
        showMessage(`Theme changed to ${theme} mode`);
    }
}

document.getElementById('theme-light').addEventListener('click', () => setTheme('light'));
document.getElementById('theme-dark').addEventListener('click', () => setTheme('dark'));
document.getElementById('theme-auto').addEventListener('click', () => setTheme('auto'));

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (state.theme === 'auto') {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
});

// Initialize with light theme
setTheme('light');

// ============================================
// Surprise Button Functionality
// ============================================
const surpriseMessages = [
    '🎉 You found a hidden easter egg!',
    '✨ You\'re awesome!',
    '🚀 Keep exploring!',
    '🌟 You\'re doing great!',
    '💫 Amazing choice!',
    '🎯 Bullseye!',
    '🔥 Fire!',
    '😄 Made you smile!',
    '⭐ Superstar!',
    '🎊 Party time!'
];

document.getElementById('surprise-btn').addEventListener('click', function() {
    const randomIndex = Math.floor(Math.random() * surpriseMessages.length);
    showMessage(surpriseMessages[randomIndex], true);
    
    // Add a fun animation to the button
    this.style.transform = 'scale(1.1) rotate(5deg)';
    setTimeout(() => {
        this.style.transform = '';
    }, 300);
});

// ============================================
// Message Display
// ============================================
const messageBox = document.getElementById('message-box');
const messageText = document.getElementById('message-text');

function showMessage(text, isSpecial = false) {
    messageText.textContent = text;
    messageBox.style.borderColor = isSpecial ? 'var(--accent-primary)' : 'var(--border-color)';
    messageBox.style.transform = 'scale(1.02)';
    setTimeout(() => {
        messageBox.style.transform = 'scale(1)';
    }, 200);
}

// ============================================
// Countdown Timer Modal
// ============================================
const modal = document.getElementById('countdown-modal');
const countdownBtn = document.getElementById('countdown-btn');
const modalClose = document.getElementById('modal-close');
const minutesInput = document.getElementById('countdown-minutes');
const secondsInput = document.getElementById('countdown-seconds');
const progressBar = document.getElementById('progress-bar');

let countdownInterval = null;
let totalSeconds = 300;
let remainingSeconds = 300;
let isPaused = false;

countdownBtn.addEventListener('click', () => {
    modal.classList.add('active');
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    clearInterval(countdownInterval);
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        clearInterval(countdownInterval);
    }
});

function startCountdown() {
    clearInterval(countdownInterval);
    
    const mins = parseInt(minutesInput.value) || 0;
    const secs = parseInt(secondsInput.value) || 0;
    totalSeconds = mins * 60 + secs;
    
    if (totalSeconds <= 0) {
        showMessage('Please enter a valid time');
        return;
    }
    
    remainingSeconds = totalSeconds;
    isPaused = false;
    
    updateCountdownDisplay();
    
    countdownInterval = setInterval(() => {
        if (!isPaused) {
            remainingSeconds--;
            updateCountdownDisplay();
            
            if (remainingSeconds <= 0) {
                clearInterval(countdownInterval);
                showMessage('⏰ Time\'s up! ⏰', true);
            }
        }
    }, 1000);
    
    showMessage('Countdown started!');
}

function updateCountdownDisplay() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    minutesInput.value = mins.toString().padStart(2, '0');
    secondsInput.value = secs.toString().padStart(2, '0');
    
    // Update progress bar
    const progress = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;
    progressBar.style.width = `${progress}%`;
}

document.getElementById('start-countdown').addEventListener('click', startCountdown);

document.getElementById('pause-countdown').addEventListener('click', function() {
    isPaused = !isPaused;
    this.textContent = isPaused ? 'Resume' : 'Pause';
    showMessage(isPaused ? 'Countdown paused' : 'Countdown resumed');
});

document.getElementById('reset-countdown').addEventListener('click', function() {
    clearInterval(countdownInterval);
    minutesInput.value = '05';
    secondsInput.value = '00';
    progressBar.style.width = '100%';
    isPaused = false;
    document.getElementById('pause-countdown').textContent = 'Pause';
    showMessage('Countdown reset');
});

// ============================================
// Initial Message
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    showMessage('Page loaded successfully!');
    console.log('✅ JavaScript is running perfectly!');
    console.log('🎉 Interactive Landing Page initialized!');
});

// Log state for debugging
console.log('📊 Initial State:', state);