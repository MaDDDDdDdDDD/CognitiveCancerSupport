// Dashboard State
let lastAssessment = localStorage.getItem('lastAssessment') || 'No data yet';
let symptomCount = parseInt(localStorage.getItem('symptomCount') || '0');
let brainGameScore = parseInt(localStorage.getItem('brainGameScore') || '0');

function updateDashboard() {
    const la = document.getElementById('lastAssessment');
    const sc = document.getElementById('symptomCount');
    const bgs = document.getElementById('brainGameScore');
    if (la) la.textContent = lastAssessment;
    if (sc) sc.textContent = symptomCount;
    if (bgs) bgs.textContent = brainGameScore;
}

document.addEventListener('DOMContentLoaded', function() {
    updateDashboard();

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reaching out! We will get back to you soon.');
            this.reset();
        });
    }

    // Cognitive Self-Assessment
    const cognitiveForm = document.getElementById('cognitiveForm');
    const cognitiveResult = document.getElementById('cognitiveResult');
    if (cognitiveForm) {
        cognitiveForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const checked = Array.from(cognitiveForm.querySelectorAll('input[type="checkbox"]:checked'));
            const now = new Date().toLocaleString();
            lastAssessment = now;
            localStorage.setItem('lastAssessment', lastAssessment);
            if (checked.length === 0) {
                cognitiveResult.textContent = 'No cognitive or functional symptoms reported. Keep monitoring your health!';
                cognitiveResult.style.color = 'green';
            } else {
                const symptoms = checked.map(cb => cb.parentElement.textContent.trim()).join(', ');
                cognitiveResult.textContent = `You reported: ${symptoms}. Consider discussing these with your healthcare provider if they persist.`;
                cognitiveResult.style.color = 'orange';
            }
            updateDashboard();
        });
    }

    // Symptom Tracker
    const symptomForm = document.getElementById('symptomForm');
    const symptomInput = document.getElementById('symptomInput');
    const symptomList = document.getElementById('symptomList');
    if (symptomForm) {
        symptomForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const symptom = symptomInput.value.trim();
            if (symptom) {
                const li = document.createElement('li');
                li.textContent = symptom;
                symptomList.appendChild(li);
                symptomInput.value = '';
                symptomCount++;
                localStorage.setItem('symptomCount', symptomCount);
                updateDashboard();
            }
        });
    }

    // Dynamic Quiz
    const quizForm = document.getElementById('quizForm');
    const quizResult = document.getElementById('quizResult');
    const quizQuestionDiv = document.getElementById('quizQuestion');
    const quizQuestions = [
        {
            question: 'Which of the following is a common symptom of cancer?',
            options: [
                { text: 'Headache', value: 'a' },
                { text: 'Unexplained weight loss', value: 'b' },
                { text: 'Sneezing', value: 'c' }
            ],
            correct: 'b',
            explanation: 'Unexplained weight loss is a common symptom.'
        },
        {
            question: 'Which lifestyle change can help reduce cancer risk?',
            options: [
                { text: 'Smoking more', value: 'a' },
                { text: 'Eating healthy and staying active', value: 'b' },
                { text: 'Avoiding fruits', value: 'c' }
            ],
            correct: 'b',
            explanation: 'Healthy eating and activity reduce risk.'
        },
        {
            question: 'What is a recommended cancer screening?',
            options: [
                { text: 'Blood pressure check', value: 'a' },
                { text: 'Mammogram', value: 'b' },
                { text: 'Vision test', value: 'c' }
            ],
            correct: 'b',
            explanation: 'Mammograms are recommended for breast cancer screening.'
        },
        {
            question: 'Which of these is NOT a cancer risk factor?',
            options: [
                { text: 'Tobacco use', value: 'a' },
                { text: 'Regular exercise', value: 'b' },
                { text: 'Radiation exposure', value: 'c' }
            ],
            correct: 'b',
            explanation: 'Regular exercise is healthy, not a risk.'
        },
        {
            question: 'Which professional should you consult for cancer treatment?',
            options: [
                { text: 'Oncologist', value: 'a' },
                { text: 'Dentist', value: 'b' },
                { text: 'Optometrist', value: 'c' }
            ],
            correct: 'a',
            explanation: 'An oncologist specializes in cancer treatment.'
        }
    ];

    let currentQuizIndex = -1;

    function loadRandomQuiz() {
        quizResult.textContent = '';
        let idx;
        do {
            idx = Math.floor(Math.random() * quizQuestions.length);
        } while (idx === currentQuizIndex && quizQuestions.length > 1);
        currentQuizIndex = idx;
        const q = quizQuestions[idx];
        let html = `<p>${q.question}</p>`;
        q.options.forEach(opt => {
            html += `<label><input type="radio" name="q1" value="${opt.value}" required> ${opt.text}</label><br>`;
        });
        quizQuestionDiv.innerHTML = html;
    }

    if (quizForm && quizQuestionDiv) {
        loadRandomQuiz();
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const q = quizQuestions[currentQuizIndex];
            const answer = quizForm.q1.value;
            if (answer === q.correct) {
                quizResult.textContent = 'Correct! ' + q.explanation;
                quizResult.style.color = 'green';
            } else {
                quizResult.textContent = 'Incorrect. ' + q.explanation;
                quizResult.style.color = 'red';
            }
            setTimeout(loadRandomQuiz, 2000);
        });
    }
});

// Update dashboard on self-assessment
if (cognitiveForm) {
    cognitiveForm.addEventListener('submit', function(e) {
        // ...existing code...
        const now = new Date().toLocaleString();
        lastAssessment = now;
        localStorage.setItem('lastAssessment', lastAssessment);
        updateDashboard();
    });
}

// Update dashboard on symptom tracker
if (symptomForm) {
    symptomForm.addEventListener('submit', function(e) {
        // ...existing code...
        symptomCount++;
        localStorage.setItem('symptomCount', symptomCount);
        updateDashboard();
    });
}

// Simple Brain Game: Memory Match
const gameBoard = document.getElementById('gameBoard');
const gameStatus = document.getElementById('gameStatus');
let cards = [];
let flipped = [];
let matched = 0;
let moves = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startGame() {
    const symbols = ['🍎','🍌','🍇','🍒','🍎','🍌','🍇','🍒'];
    cards = symbols.map((symbol, i) => ({id: i, symbol, flipped: false, matched: false}));
    shuffle(cards);
    flipped = [];
    matched = 0;
    moves = 0;
    renderBoard();
    gameStatus.textContent = '';
}

function renderBoard() {
    gameBoard.innerHTML = '';
    cards.forEach((card, idx) => {
        const btn = document.createElement('button');
        btn.style.width = '70px';
        btn.style.height = '70px';
        btn.style.margin = '5px';
        btn.style.fontSize = '2rem';
        btn.disabled = card.flipped || card.matched;
        btn.textContent = card.flipped || card.matched ? card.symbol : '❓';
        btn.onclick = () => flipCard(idx);
        gameBoard.appendChild(btn);
    });
}

function flipCard(idx) {
    if (flipped.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    cards[idx].flipped = true;
    flipped.push(idx);
    renderBoard();
    if (flipped.length === 2) {
        moves++;
        setTimeout(checkMatch, 800);
    }
}

function checkMatch() {
    const [i, j] = flipped;
    if (cards[i].symbol === cards[j].symbol) {
        cards[i].matched = cards[j].matched = true;
        matched += 2;
        if (matched === cards.length) {
            gameStatus.textContent = `You won in ${moves} moves!`;
            if (brainGameScore === 0 || moves < brainGameScore) {
                brainGameScore = moves;
                localStorage.setItem('brainGameScore', brainGameScore);
                updateDashboard();
            }
        }
    } else {
        cards[i].flipped = cards[j].flipped = false;
    }
    flipped = [];
    renderBoard();
}

if (gameBoard) startGame();
// Cognitive Self-Assessment
const cognitiveForm = document.getElementById('cognitiveForm');
const cognitiveResult = document.getElementById('cognitiveResult');
if (cognitiveForm) {
    cognitiveForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const checked = Array.from(cognitiveForm.querySelectorAll('input[type="checkbox"]:checked'));
        if (checked.length === 0) {
            cognitiveResult.textContent = 'No cognitive or functional symptoms reported. Keep monitoring your health!';
            cognitiveResult.style.color = 'green';
        } else {
            const symptoms = checked.map(cb => cb.parentElement.textContent.trim()).join(', ');
            cognitiveResult.textContent = `You reported: ${symptoms}. Consider discussing these with your healthcare provider if they persist.`;
            cognitiveResult.style.color = 'orange';
        }
    });
}
// main.js

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
    this.reset();
});

// Symptom Tracker
const symptomForm = document.getElementById('symptomForm');
const symptomInput = document.getElementById('symptomInput');
const symptomList = document.getElementById('symptomList');
if (symptomForm) {
    symptomForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const symptom = symptomInput.value.trim();
        if (symptom) {
            const li = document.createElement('li');
            li.textContent = symptom;
            symptomList.appendChild(li);
            symptomInput.value = '';
        }
    });
}

// Quiz
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
if (quizForm) {
    quizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const answer = quizForm.q1.value;
        if (answer === 'b') {
            quizResult.textContent = 'Correct! Unexplained weight loss is a common symptom.';
            quizResult.style.color = 'green';
        } else {
            quizResult.textContent = 'Incorrect. The correct answer is "Unexplained weight loss".';
            quizResult.style.color = 'red';
        }
    });
}
