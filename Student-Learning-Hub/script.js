
function showMessage(feature) {
    alert("Welcome to " + feature + "! 🎉");
}

// Open the selected programming section
function showQuestions(language) {
    let section;

    if (language === "c") {
        section = document.getElementById("c-section");
    } else {
        section = document.getElementById("python-section");
    }

    section.scrollIntoView({
        behavior: "smooth"
    });
}

// Show or hide the answer
function toggleAnswer(id) {
    const answer = document.getElementById(id);

    answer.classList.toggle("show");
}

// =================================
// LIGHT / DARK MODE FUNCTION
// =================================

const themeButton = document.getElementById("themeToggle");

// Apply saved theme when page opens
function applyTheme() {
    const savedTheme = localStorage.getItem("studentHubTheme") || "dark";

    document.body.classList.toggle(
        "light-mode",
        savedTheme === "light"
    );

    if (themeButton) {
        themeButton.textContent =
            savedTheme === "light"
            ? "🌙 Switch to Dark Mode"
            : "☀️ Switch to Light Mode";
    }
}

// Switch theme when button is clicked
if (themeButton) {
    themeButton.addEventListener("click", function () {

        const isLight =
            document.body.classList.toggle("light-mode");

        const newTheme = isLight ? "light" : "dark";

        localStorage.setItem("studentHubTheme", newTheme);

        themeButton.textContent = isLight
            ? "🌙 Switch to Dark Mode"
            : "☀️ Switch to Light Mode";
    });
}

// Run when page loads
applyTheme();

// =================================
// STUDENT LEADERBOARD
// =================================

const students = [
    { name: "prajwal", avatar: "👨‍🎓", points: 950 },
    { name: "preethu", avatar: "👩‍🎓", points: 870 },
    { name: "Rahul", avatar: "🧑‍💻", points: 790 },
    { name: "nishanth", avatar: "👩‍💻", points: 720 },
    { name: "rajesh", avatar: "🧑‍🎓", points: 650 },
    { name: "prasad", avatar: "👩‍💻", points: 580 },
    { name: "sunny", avatar: "👨‍💻", points: 490 }
];

function loadLeaderboard() {

    const podium = document.getElementById("podium");
    const list = document.getElementById("leaderboardList");

    // Run only on leaderboard page
    if (!podium || !list) return;

    const sorted = [...students].sort(
        (a, b) => b.points - a.points
    );

    const medals = ["🥇", "🥈", "🥉"];
    const positions = ["first", "second", "third"];

    podium.innerHTML = sorted.slice(0, 3).map((student, index) => `
        <div class="podium-card ${positions[index]}">
            <div class="podium-medal">${medals[index]}</div>
            <div class="podium-avatar">${student.avatar}</div>
            <h3>${student.name}</h3>
            <p>⭐ ${student.points} Points</p>
        </div>
    `).join("");

    list.innerHTML = sorted.map((student, index) => `
        <div class="ranking-row">
            <span class="rank-number">#${index + 1}</span>
            <span class="student-name">
                ${student.avatar} ${student.name}
            </span>
            <span class="student-points">
                ${student.points}
            </span>
        </div>
    `).join("");
}

loadLeaderboard();
// DAILY STUDY STREAK

function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getYesterdayDate() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth() + 1).padStart(2, "0");
    const day = String(yesterday.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function updateStreakDisplay() {
    const streak = Number(localStorage.getItem("studyStreak")) || 0;

    const count = document.getElementById("streakCount");
    const message = document.getElementById("streakMessage");

    if (!count || !message) return;

    count.textContent = streak;

    if (streak === 0) {
        message.textContent = "Start your learning journey today! 🚀";
    } else if (streak < 3) {
        message.textContent = "Great start! Keep going! 💪";
    } else if (streak < 7) {
        message.textContent = "Amazing! You are building a habit! 🌟";
    } else {
        message.textContent = "Fantastic! You are a learning champion! 🏆";
    }
}


function updateStreakDisplay() {
    const streak = Number(localStorage.getItem("studyStreak")) || 0;
    const longest = Number(localStorage.getItem("longestStreak")) || 0;
    const minutes = Number(localStorage.getItem("totalStudyMinutes")) || 0;

    const count = document.getElementById("streakCount");
    const longestElement = document.getElementById("longestStreak");
    const minutesElement = document.getElementById("totalMinutes");
    const message = document.getElementById("streakMessage");

    if (!count) return;

    count.textContent = streak;
    longestElement.textContent = longest;
    minutesElement.textContent = minutes;

    if (streak === 0) {
        message.textContent = "Start your learning journey today! 🚀";
    } else {
        message.textContent = `Amazing! You have studied for ${streak} consecutive day(s)! 🔥`;
    }

    renderWeekCalendar();
}

function renderWeekCalendar() {
    const calendar = document.getElementById("weekCalendar");
    if (!calendar) return;

    const history = JSON.parse(
        localStorage.getItem("studyHistory") || "[]"
    );

    const today = new Date();
    const monday = new Date(today);
    const day = (today.getDay() + 6) % 7;
    monday.setDate(today.getDate() - day);

    const names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    calendar.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const dateString = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

        const item = document.createElement("div");
        item.textContent = names[i] + " " + date.getDate();

        if (history.includes(dateString)) {
            item.classList.add("completed");
        }

        if (dateString === getTodayDate()) {
            item.classList.add("today");
        }

        calendar.appendChild(item);
    }
}

function updateStudyStreak() {
    const today = getTodayDate();
    const yesterday = getYesterdayDate();

    const lastStudyDate = localStorage.getItem("lastStudyDate");
    let streak = Number(localStorage.getItem("studyStreak")) || 0;
    let history = JSON.parse(
        localStorage.getItem("studyHistory") || "[]"
    );

    if (lastStudyDate === today) {
        alert("You have already marked today's study! 🎉");
        return;
    }

    if (lastStudyDate === yesterday) {
        streak++;
    } else {
        streak = 1;
    }

    history.push(today);

    localStorage.setItem("studyStreak", streak);
    localStorage.setItem("lastStudyDate", today);
    localStorage.setItem("studyHistory", JSON.stringify(history));

    let longest = Number(localStorage.getItem("longestStreak")) || 0;

    if (streak > longest) {
        longest = streak;
        localStorage.setItem("longestStreak", longest);
    }

    updateStreakDisplay();

    alert("Great work! Your streak is now " + streak + " day(s)! 🔥");
}

updateStreakDisplay();

// 🤖 AI STUDY ASSISTANT

function addChatMessage(message, sender) {
    const chat = document.getElementById("chatMessages");

    if (!chat) return;

    const messageDiv = document.createElement("div");
    messageDiv.className = sender === "user"
        ? "user-message"
        : "bot-message";

    messageDiv.textContent = message;

    chat.appendChild(messageDiv);
    chat.scrollTop = chat.scrollHeight;
}

function getStudyAnswer(question) {
    const q = question.toLowerCase();

    if (q.includes("c programming") || q.includes("what is c")) {
        return "💻 C is a programming language used to develop software and applications. It teaches important concepts like variables, loops, arrays and functions.";
    }

    if (q.includes("array")) {
        return "📚 An array stores multiple values of the same data type in one variable. Example: int marks[5] = {80, 90, 75, 85, 95};";
    }

    if (q.includes("string")) {
        return "📝 A string in C is a collection of characters ending with the special character '\\0'. Example: char name[] = \"Student\";";
    }

    if (q.includes("python") || q.includes("loop")) {
        return "🐍 Python loops help you repeat instructions. The two common loops are for loops and while loops. Example: for i in range(5): print(i)";
    }

    if (q.includes("study tips") || q.includes("study")) {
        return "🎯 Here are 4 study tips:\n1. Study for 25 minutes.\n2. Take a 5-minute break.\n3. Practise questions daily.\n4. Revise what you learned.";
    }

    if (q.includes("ai") || q.includes("machine learning")) {
        return "🤖 Artificial Intelligence (AI) helps machines perform tasks that normally require human intelligence. Machine Learning is a part of AI that learns patterns from data.";
    }

    if (q.includes("hello") || q.includes("hi")) {
        return "👋 Hello! Welcome to Student Hub. What subject would you like to learn today?";
    }

    if (q.includes("help")) {
        return "😊 I can help with C programming, Python, arrays, strings, AI basics and study tips. Try asking me a question!";
    }

    return "🤔 That's an interesting question! I'm still learning. Try asking about C programming, Python, arrays, strings, AI or study tips.";
}

function sendMessage() {
    const input = document.getElementById("userQuestion");

    if (!input) return;

    const question = input.value.trim();

    if (question === "") {
        alert("Please enter a question! 😊");
        return;
    }

    addChatMessage(question, "user");

    const answer = getStudyAnswer(question);

    setTimeout(function () {
        addChatMessage(answer, "bot");
    }, 400);

    input.value = "";
}

function askQuestion(question) {
    const input = document.getElementById("userQuestion");

    if (!input) return;

    input.value = question;
    sendMessage();
}

// CLEAR CHAT

function clearChat() {
    const chat = document.getElementById("chatMessages");

    if (!chat) return;

    chat.innerHTML = `
        <div class="bot-message">
            👋 Hello dude! I'm your Study Buddy.
            Ask me a question to start learning!
        </div>
    `;
}

// INCLUDE SELECTED SUBJECT IN STUDENT QUESTION

const originalSendMessage = sendMessage;

function sendMessage() {
    const input = document.getElementById("userQuestion");
    const subject = document.getElementById("studySubject");

    if (!input || !subject) {
        originalSendMessage();
        return;
    }

    const question = input.value.trim();

    if (question === "") {
        alert("Please enter a question! 😊");
        return;
    }

    const selectedSubject = subject.value;

    addChatMessage(
        "📚 " + selectedSubject + ": " + question,
        "user"
    );

    const answer = getStudyAnswer(question);

    setTimeout(function () {
        addChatMessage(answer, "bot");
    }, 400);

    input.value = "";
}

// 🎯 DAILY LEARNING GOALS

function getGoalStorageKey() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return "studentGoals_" + year + "-" + month + "-" + day;
}

function loadDailyGoals() {
    const form = document.getElementById("goalForm");
    const list = document.getElementById("goalList");

    // Run only on the Daily Goals page
    if (!form || !list) return;

    const dateElement = document.getElementById("goalDate");

    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString(
            "en-IN",
            { day: "numeric", month: "short", year: "numeric" }
        );
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const input = document.getElementById("goalInput");
        const task = input.value.trim();

        if (task === "") return;

        const goals = getDailyGoals();

        goals.push({
            id: Date.now(),
            text: task,
            completed: false
        });

        saveDailyGoals(goals);

        input.value = "";
        renderDailyGoals();
    });

    renderDailyGoals();
}

function getDailyGoals() {
    return JSON.parse(
        localStorage.getItem(getGoalStorageKey()) || "[]"
    );
}

function saveDailyGoals(goals) {
    localStorage.setItem(
        getGoalStorageKey(),
        JSON.stringify(goals)
    );
}

function renderDailyGoals() {
    const list = document.getElementById("goalList");

    if (!list) return;

    const goals = getDailyGoals();

    const total = goals.length;
    const completed = goals.filter(goal => goal.completed).length;
    const remaining = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("remainingTasks").textContent = remaining;
    document.getElementById("progressPercentage").textContent = percentage + "%";
    document.getElementById("goalProgressBar").style.width = percentage + "%";

    const motivation = document.getElementById("goalMotivation");

    if (total === 0) {
        motivation.textContent = "Add your first goal and start learning! 💜";
    } else if (percentage === 100) {
        motivation.textContent = "Amazing! All goals completed. You're a champion dude! 🏆";
    } else if (percentage >= 50) {
        motivation.textContent = "Great progress! Keep going dude! 💪";
    } else {
        motivation.textContent = "Every small step counts. You can do it dude! 🚀";
    }

    list.innerHTML = "";

    if (total === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-goals";
        empty.textContent = "No goals yet. Add your first study task! 📚";
        list.appendChild(empty);
        return;
    }

    goals.forEach(function(goal) {
        const item = document.createElement("div");
        item.className = "goal-item";

        if (goal.completed) {
            item.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.completed;
        checkbox.setAttribute("aria-label", "Mark task complete");

        checkbox.addEventListener("change", function() {
            const updatedGoals = getDailyGoals();
            const selected = updatedGoals.find(g => g.id === goal.id);

            if (selected) {
                selected.completed = checkbox.checked;
                saveDailyGoals(updatedGoals);
                renderDailyGoals();
            }
        });

        const taskText = document.createElement("span");
        taskText.textContent = goal.text;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-goal";
        deleteButton.textContent = "🗑️";
        deleteButton.title = "Delete goal";

        deleteButton.addEventListener("click", function() {
            const updatedGoals = getDailyGoals().filter(
                g => g.id !== goal.id
            );

            saveDailyGoals(updatedGoals);
            renderDailyGoals();
        });

        item.appendChild(checkbox);
        item.appendChild(taskText);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });
}

loadDailyGoals();

// 📝 INTERACTIVE QUIZ SYSTEM

const quizQuestions = {
    C: [
        {
            question: "Which function is used to display output in C?",
            options: ["scanf()", "printf()", "main()", "input()"],
            answer: 1
        },
        {
            question: "Which symbol ends a statement in C?",
            options: [".", ":", ";", ","],
            answer: 2
        },
        {
            question: "Which data type stores whole numbers?",
            options: ["float", "char", "int", "double"],
            answer: 2
        },
        {
            question: "Which header file is commonly used for printf()?",
            options: ["math.h", "stdio.h", "string.h", "stdlib.h"],
            answer: 1
        },
        {
            question: "Which loop executes at least once?",
            options: ["for", "while", "do-while", "none"],
            answer: 2
        }
    ],

    Python: [
        {
            question: "Which function displays output in Python?",
            options: ["echo()", "printf()", "print()", "show()"],
            answer: 2
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "$"],
            answer: 1
        },
        {
            question: "Which data type stores True or False?",
            options: ["int", "str", "bool", "float"],
            answer: 2
        },
        {
            question: "Which keyword defines a function?",
            options: ["function", "define", "fun", "def"],
            answer: 3
        },
        {
            question: "What is the output of 2 ** 3?",
            options: ["6", "8", "9", "5"],
            answer: 1
        }
    ],

    Computer: [
        {
            question: "What is the brain of a computer?",
            options: ["Monitor", "Keyboard", "CPU", "Mouse"],
            answer: 2
        },
        {
            question: "Which device is used to type text?",
            options: ["Monitor", "Keyboard", "Speaker", "Printer"],
            answer: 1
        },
        {
            question: "What does RAM stand for?",
            options: [
                "Read Access Memory",
                "Random Access Memory",
                "Run All Memory",
                "Rapid Action Machine"
            ],
            answer: 1
        },
        {
            question: "Which is an operating system?",
            options: ["Windows", "HTML", "Python", "Google"],
            answer: 0
        },
        {
            question: "Which one is an output device?",
            options: ["Mouse", "Keyboard", "Scanner", "Monitor"],
            answer: 3
        }
    ]
};

let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let currentQuizScore = 0;
let selectedQuizSubject = "";

function startInteractiveQuiz() {
    const subject = document.getElementById("quizSubject");

    if (!subject) return;

    selectedQuizSubject = subject.value;
    currentQuizQuestions = quizQuestions[selectedQuizSubject];

    currentQuestionIndex = 0;
    currentQuizScore = 0;

    document.getElementById("quizStart").hidden = true;
    document.getElementById("quizResult").hidden = true;
    document.getElementById("quizGame").hidden = false;

    showQuizQuestion();
}

function showQuizQuestion() {
    const question = currentQuizQuestions[currentQuestionIndex];

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestionIndex + 1) +
        " / " + currentQuizQuestions.length;

    document.getElementById("quizScore").textContent =
        "⭐ Score: " + currentQuizScore;

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("quizProgressBar").style.width =
        (currentQuestionIndex / currentQuizQuestions.length * 100) + "%";

    document.getElementById("answerFeedback").textContent = "";

    const optionsContainer = document.getElementById("answerOptions");
    optionsContainer.innerHTML = "";

    document.getElementById("nextQuestionBtn").disabled = true;

    question.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = String.fromCharCode(65 + index) + ". " + option;

        button.addEventListener("click", function() {
            checkQuizAnswer(index, button);
        });

        optionsContainer.appendChild(button);
    });
}

function checkQuizAnswer(selectedIndex, selectedButton) {
    const question = currentQuizQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll(".answer-option");
    const feedback = document.getElementById("answerFeedback");

    buttons.forEach(button => button.disabled = true);

    if (selectedIndex === question.answer) {
        currentQuizScore++;
        selectedButton.classList.add("correct");
        feedback.textContent = "🎉 Correct answer! Great job!";
    } else {
        selectedButton.classList.add("wrong");
        buttons[question.answer].classList.add("correct");
        feedback.textContent =
            "❌ Not quite! The correct answer is: " +
            question.options[question.answer];
    }

    document.getElementById("quizScore").textContent =
        "⭐ Score: " + currentQuizScore;

    document.getElementById("nextQuestionBtn").disabled = false;
}

function goToNextQuizQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuizQuestions.length) {
        showQuizQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById("quizGame").hidden = true;
    document.getElementById("quizResult").hidden = false;

    const total = currentQuizQuestions.length;
    const percentage = Math.round((currentQuizScore / total) * 100);

    document.getElementById("finalScore").textContent =
        currentQuizScore + " / " + total;

    let message = "";

    if (percentage === 100) {
        message = "🏆 Perfect score! You are amazing!";
    } else if (percentage >= 60) {
        message = "🌟 Great work! Keep improving!";
    } else {
        message = "💪 Good try! Revise and try again!";
    }

    document.getElementById("resultMessage").textContent =
        message + " Your result: " + percentage + "%";

    const history = JSON.parse(
        localStorage.getItem("studentQuizHistory") || "[]"
    );

    history.push({
        subject: selectedQuizSubject,
        score: currentQuizScore,
        total: total,
        percentage: percentage,
        date: new Date().toLocaleDateString("en-IN")
    });

    localStorage.setItem(
        "studentQuizHistory",
        JSON.stringify(history)
    );
// Record today's study activity
markStudyActivity();

    document.getElementById("quizProgressBar").style.width = "100%";
}

function restartInteractiveQuiz() {
    document.getElementById("quizResult").hidden = true;
    document.getElementById("quizStart").hidden = false;
}

// Run only on the quiz page

const startQuizButton = document.getElementById("startQuizBtn");
const nextQuizButton = document.getElementById("nextQuestionBtn");
const restartQuizButton = document.getElementById("restartQuizBtn");

if (startQuizButton) {
    startQuizButton.addEventListener("click", startInteractiveQuiz);
}

if (nextQuizButton) {
    nextQuizButton.addEventListener("click", goToNextQuizQuestion);
}

if (restartQuizButton) {
    restartQuizButton.addEventListener("click", restartInteractiveQuiz);
}

// 📊 SMART STUDENT PROGRESS DASHBOARD

function updateSmartProgress() {

    const totalElement = document.getElementById("totalQuizzes");

    // Run only on the My Progress page
    if (!totalElement) return;

    // Read quiz history
    const history = JSON.parse(
        localStorage.getItem("studentQuizHistory") || "[]"
    );

    const total = history.length;

    const average = total > 0
        ? Math.round(
            history.reduce((sum, quiz) => sum + quiz.percentage, 0) / total
        )
        : 0;

    const best = total > 0
        ? Math.max(...history.map(quiz => quiz.percentage))
        : 0;

    document.getElementById("totalQuizzes").textContent = total;
    document.getElementById("averageScore").textContent = average + "%";
    document.getElementById("bestScore").textContent = best + "%";

    // Display quiz history
    const historyContainer = document.getElementById("quizHistory");

    if (total === 0) {
        historyContainer.textContent =
            "No quiz attempts yet. Complete a quiz to see your results!";
    } else {
        historyContainer.innerHTML = "";

        history.slice().reverse().forEach(function(quiz) {
            const item = document.createElement("div");
            item.className = "quiz-history-item";

            const subject = document.createElement("span");
            subject.textContent = "📚 " + quiz.subject + " - " + quiz.date;

            const score = document.createElement("strong");
            score.textContent =
                quiz.score + "/" + quiz.total + " (" + quiz.percentage + "%)";

            item.appendChild(subject);
            item.appendChild(score);

            historyContainer.appendChild(item);
        });
    }

    // Read today's goals
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const goalKey = "studentGoals_" + year + "-" + month + "-" + day;

    const goals = JSON.parse(
        localStorage.getItem(goalKey) || "[]"
    );

    const completed = goals.filter(goal => goal.completed).length;
    const goalTotal = goals.length;

    document.getElementById("todayGoals").textContent =
        completed + "/" + goalTotal;

    const goalPercentage = goalTotal > 0
        ? Math.round((completed / goalTotal) * 100)
        : 0;

    document.getElementById("overallGoalBar").style.width =
        goalPercentage + "%";

    document.getElementById("goalProgressText").textContent =
        goalTotal > 0
            ? completed + " of " + goalTotal +
              " goals completed today (" + goalPercentage + "%)."
            : "No goals added today. Visit Daily Goals to get started!";
}

updateSmartProgress();

// 🔥 DAILY STUDY STREAK SYSTEM

function getTodayStudyDate() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

function getStudyDates() {
    return JSON.parse(
        localStorage.getItem("studentStudyDates") || "[]"
    );
}

// Call this when a student completes a learning activity
function markStudyActivity() {
    const dates = getStudyDates();
    const today = getTodayStudyDate();

    if (!dates.includes(today)) {
        dates.push(today);
        localStorage.setItem(
            "studentStudyDates",
            JSON.stringify(dates)
        );
    }
}

function getStreakNumber(dates) {
    if (dates.length === 0) return 0;

    const sortedDates = [...new Set(dates)].sort();

    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const todayKey = getTodayStudyDate();

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayKey =
        yesterday.getFullYear() + "-" +
        String(yesterday.getMonth() + 1).padStart(2, "0") + "-" +
        String(yesterday.getDate()).padStart(2, "0");

    const latest = sortedDates[sortedDates.length - 1];

    // A streak remains current if the latest activity was today or yesterday
    if (latest !== todayKey && latest !== yesterdayKey) {
        return 0;
    }

    let streak = 0;
    let checkDate = latest;

    while (sortedDates.includes(checkDate)) {
        streak++;

        const previous = new Date(checkDate + "T12:00:00");
        previous.setDate(previous.getDate() - 1);

        checkDate =
            previous.getFullYear() + "-" +
            String(previous.getMonth() + 1).padStart(2, "0") + "-" +
            String(previous.getDate()).padStart(2, "0");
    }

    return streak;
}

function getLongestStreak(dates) {
    const sortedDates = [...new Set(dates)].sort();

    let longest = 0;
    let current = 0;
    let previousDate = null;

    sortedDates.forEach(function(dateKey) {
        const date = new Date(dateKey + "T12:00:00");

        if (previousDate) {
            const difference =
                (date - previousDate) / (1000 * 60 * 60 * 24);

            current = difference === 1 ? current + 1 : 1;
        } else {
            current = 1;
        }

        longest = Math.max(longest, current);
        previousDate = date;
    });

    return longest;
}

function displayStudyStreak() {
    const streakElement = document.getElementById("currentStreak");

    // Run only on the Study Streak page
    if (!streakElement) return;

    const dates = getStudyDates();
    const current = getStreakNumber(dates);
    const longest = getLongestStreak(dates);

    document.getElementById("currentStreak").textContent =
        current + (current === 1 ? " Day" : " Days");

    document.getElementById("longestStreak").textContent = longest;
    document.getElementById("totalStudyDays").textContent = dates.length;

    const message = document.getElementById("streakMessage");

    if (current === 0) {
        message.textContent = "Start today! Complete a quiz or goal. 🌱";
    } else if (current >= 7) {
        message.textContent = "Amazing consistency! You're on fire! 🔥";
    } else {
        message.textContent = "Great job! Keep your streak alive! 💪";
    }

    // Show the last seven days
    const week = document.getElementById("streakWeek");
    week.innerHTML = "";

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setHours(12, 0, 0, 0);
        date.setDate(date.getDate() - i);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        const key = year + "-" + month + "-" + day;
        const active = dates.includes(key);

        const dayBox = document.createElement("div");
        dayBox.className = active ? "streak-day active" : "streak-day";

        const dayName = document.createElement("strong");
        dayName.textContent = date.toLocaleDateString("en-IN", {
            weekday: "short"
        });

        const icon = document.createElement("span");
        icon.textContent = active ? "🔥" : "○";

        dayBox.appendChild(dayName);
        dayBox.appendChild(icon);
        week.appendChild(dayBox);
    }
}

displayStudyStreak();

