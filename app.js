// ============================================================
// TELEGRAM WEBAPP
// ============================================================
if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('secondary_bg_color'); } catch(e) {}
}

// ============================================================
// AUDIO
// ============================================================
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
    if (!audioCtx) audioCtx = new AudioContext();
}

function playCorrect() {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.setValueAtTime(1108.73, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
    osc.start(); osc.stop(audioCtx.currentTime + 0.4);
    if (navigator.vibrate) navigator.vibrate(50);
}

function playWrong() {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.25, audioCtx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    osc.start(); osc.stop(audioCtx.currentTime + 0.3);
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
}

// ============================================================
// UTILS
// ============================================================
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ============================================================
// DATA  (координаты 2, 4, 5 обновлены по вашим данным)
// ============================================================
const places = [
    {
        id: 1,
        lat: 56.347592, lng: 43.868608,   // без изменений
        title: "Памятник Ростиславу Алексееву",
        desc: "Ростислав Евгеньевич Алексеев — выдающийся советский кораблестроитель, первопроходец в создании судов на подводных крыльях («Ракета», «Метеор», «Комета») и экранопланов. Памятник установлен на пересечении Юбилейного бульвара и улицы Коминтерна в 2009 году. Скульптор Татьяна Холуева изобразила конструктора в стремительном движении: в правой руке блокнот с логарифмической линейкой, левой он придерживает развевающийся плащ. Постамент стилизован под нос корабля, за спиной — символические крылья.",
        img: "https://via.placeholder.com/600x300/2481cc/ffffff?text=Р.Алексеев",
        quiz: [
            { q: "Кем был Ростислав Алексеев?", options: ["Создателем судов на подводных крыльях", "Основателем завода «Красное Сормово»", "Директором завода в 1990-е"], answer: 0 },
            { q: "В каком году был открыт памятник?", options: ["В 2009 году", "В 1991 году", "В 2015 году"], answer: 0 }
        ]
    },
    {
        id: 2,
        lat: 56.344620, lng: 43.864028,   // ИСПРАВЛЕНО: памятник «Метеор»
        title: "Судно «Метеор»",
        desc: "Памятник легендарному пассажирскому судну на подводных крыльях «Метеор» установлен на площади Буревестника, напротив администрации Сормовского района. Корпус судна был построен на заводе «Красное Сормово». «Метеоры» стали символом скорости и научно-технического прогресса, сократив время в пути между городами в несколько раз. Памятник — дань уважения всем судостроителям, создававшим эти машины.",
        img: "https://via.placeholder.com/600x300/4caf50/ffffff?text=Метеор",
        quiz: [
            { q: "Где установлен памятник?", options: ["На площади Буревестника", "В сквере на ул. Ефремова", "На Юбилейном бульваре"], answer: 0 },
            { q: "На каком заводе построен корпус?", options: ["На заводе «Красное Сормово»", "На Волжском автозаводе", "На заводе «Красный Октябрь»"], answer: 0 }
        ]
    },
    {
        id: 3,
        lat: 56.349469, lng: 43.866586,   // без изменений
        title: "Памятник Дмитрию Бенардаки",
        desc: "Дмитрий Егорович Бенардаки — потомственный дворянин, промышленник и меценат. Именно с его лёгкой руки Сормово превратилось из тихой деревушки в крупнейший промышленный центр России. Бронзовая фигура высотой около трёх метров установлена на Сормовском пятачке в 2019 году. Бенардаки изображён стоящим у рабочего стола с чертежами и макетом первого двухпалубного парохода. Памятник стал символом основания завода «Красное Сормово».",
        img: "https://via.placeholder.com/600x300/e67e22/ffffff?text=Д.Бенардаки",
        quiz: [
            { q: "Кем был Дмитрий Бенардаки?", options: ["Основал Сормовский завод", "Спроектировал «Метеор»", "Был главным конструктором ЦКБ"], answer: 0 },
            { q: "Год открытия памятника?", options: ["2019", "2010", "2005"], answer: 0 }
        ]
    },
    {
        id: 4,
        lat: 56.345614, lng: 43.863939,   // ИСПРАВЛЕНО: памятник Николаю Жаркову
        title: "Памятник Николаю Жаркову",
        desc: "Николай Сергеевич Жарков — легендарная личность для Сормова. Он проработал на заводе «Красное Сормово» более полувека, долгие годы занимая должность генерального директора. Под его руководством было построено более сотни подводных лодок, включая атомные, а также глубоководные аппараты. За выдающиеся трудовые успехи удостоен звания Героя Труда Российской Федерации. Памятник работы скульптора Алексея Щитова открыт в 2025 году на Юбилейном бульваре.",
        img: "https://via.placeholder.com/600x300/9b59b6/ffffff?text=Н.Жарков",
        quiz: [
            { q: "Сколько лет он руководил заводом?", options: ["34 года", "20 лет", "57 лет"], answer: 0 },
            { q: "Что производил завод при Жаркове?", options: ["Подводные лодки", "Космические ракеты", "Тракторы"], answer: 0 }
        ]
    },
    {
        id: 5,
        lat: 56.347482, lng: 43.869204,   // ИСПРАВЛЕНО: памятный знак с моделью экраноплана В. Иконникову
        title: "Памятный знак Валерию Иконникову",
        desc: "Валерий Васильевич Иконников — выдающийся инженер, главный конструктор ЦКБ по судам на подводных крыльях (1968–1988). Принимал участие в создании экранопланов «Орлёнок», «Лунь» и «Волга-2». В 2023 году в сквере его имени установили закладной камень, а в 2024 году после благоустройства появились памятный знак и модель экраноплана «Орлёнок». На стеле размещены QR-коды для получения дополнительной информации о судах, в разработке которых участвовал Иконников.",
        img: "https://via.placeholder.com/600x300/1abc9c/ffffff?text=В.Иконников",
        quiz: [
            { q: "Что установлено рядом с памятником?", options: ["Модель экраноплана «Орлёнок»", "Копия «Метеора»", "Якорь с крейсера"], answer: 0 },
            { q: "Год открытия памятного знака после благоустройства?", options: ["2024", "2020", "2018"], answer: 0 }
        ]
    }
];

// Перемешиваем ответы
places.forEach(place => {
    place.quiz.forEach(q => {
        const correctAnswerText = q.options[q.answer];
        q.options = shuffleArray(q.options);
        q.answer = q.options.indexOf(correctAnswerText);
    });
});

// ============================================================
// STATE
// ============================================================
let score = 0;
const totalQuestions = places.reduce((sum, p) => sum + p.quiz.length, 0);
let answeredQuizzes = {};
let attemptsTracker = {};
let currentUnlockedId = 1;

// ============================================================
// MAP
// ============================================================
const map = L.map('map').setView([56.347, 43.867], 16);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap', maxZoom: 19
}).addTo(map);

const infoPanel = document.getElementById('infoPanel');
const infoTitle = document.getElementById('infoTitle');
const infoContent = document.getElementById('infoContent');
const progressBar = document.getElementById('progressBar');

// ============================================================
// TOAST
// ============================================================
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `show ${type}`;
    setTimeout(() => { toast.className = ''; }, 3000);
}

// ============================================================
// PROGRESS
// ============================================================
function updateProgress() {
    const answeredCount = Object.keys(answeredQuizzes).length;
    progressBar.style.width = (answeredCount / totalQuestions) * 100 + '%';
}

// ============================================================
// MARKERS
// ============================================================
function updateMarkers() {
    map.eachLayer(layer => {
        if (layer instanceof L.Marker) map.removeLayer(layer);
    });
    createMarkers();
}

function createMarkers() {
    places.forEach(place => {
        const isUnlocked = place.id === currentUnlockedId;
        const isCompleted = Object.keys(answeredQuizzes).filter(k => k.startsWith(place.id + '_')).length === place.quiz.length;

        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div class="${isUnlocked ? 'marker-pulse' : ''}" style="
                background:${isCompleted ? '#4caf50' : (isUnlocked ? '#2481cc' : '#999')};
                color:#fff; border-radius:50%; width:34px; height:34px;
                display:flex; align-items:center; justify-content:center;
                font-weight:bold; font-size:15px; border:2.5px solid #fff;
                box-shadow:0 2px 8px rgba(0,0,0,0.3);
                opacity:${isUnlocked || isCompleted ? '1' : '0.5'};
            ">${isCompleted ? '✓' : place.id}</div>`,
            iconSize: [34, 34], iconAnchor: [17, 17]
        });

        const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);

        marker.on('click', () => {
            if (place.id > currentUnlockedId) {
                showToast(`Сначала пройдите точку №${currentUnlockedId}`, 'error');
                return;
            }
            showStartScreen(place);
        });
    });
}

createMarkers();

// ============================================================
// START SCREEN
// ============================================================
function showStartScreen(place) {
    infoTitle.textContent = place.title;

    let html = `<img src="${place.img}" alt="${place.title}">`;
    html += `<p>${place.desc}</p>`;

    const allQuestionsForPlace = place.quiz.length;
    const answeredForPlace = Object.keys(answeredQuizzes).filter(key => key.startsWith(place.id + '_')).length;

    if (answeredForPlace === allQuestionsForPlace) {
        html += `<div class="quiz-result correct" style="margin-top:16px;">✅ Эта точка уже пройдена</div>`;
        if (place.id < places.length) {
            html += `<button class="action-btn" onclick="goToNextPoint(${place.id})">Перейти к следующей точке ➡</button>`;
        } else {
            html += `<button class="action-btn" onclick="showFinalReward()">Посмотреть награду 🏆</button>`;
        }
        html += `<button class="action-btn secondary" onclick="closePanel()">Вернуться на карту</button>`;
    } else {
        html += `<button class="action-btn" onclick="showQuizScreen(${place.id})">Перейти к тесту 👉</button>`;
        html += `<button class="action-btn secondary" onclick="closePanel()">Вернуться на карту</button>`;
    }

    infoContent.innerHTML = html;
    infoPanel.classList.add('active');
    infoPanel.scrollTop = 0;
}

// ============================================================
// QUIZ SCREEN
// ============================================================
window.showQuizScreen = function(placeId) {
    const place = places.find(p => p.id === placeId);

    infoTitle.innerHTML = `${place.title} <br><span style="font-size:14px; font-weight:500; color:var(--tg-theme-hint-color); display:block; margin-top:5px;">Проверка знаний</span>`;

    let html = `<div class="quiz-wrapper">`;
    html += `<div id="top-finish-btn-container"></div>`;

    place.quiz.forEach((q, qIndex) => {
        const quizId = `${place.id}_${qIndex}`;

        if (!answeredQuizzes[quizId]) {
            html += `<div class="quiz-card" id="quiz-box-${quizId}">
                       <div class="quiz-header">
                         <p>${q.q}</p>
                         <span class="attempts-badge" id="attempts-${quizId}">Попытки: 2/2</span>
                       </div>`;
            q.options.forEach((opt, optIndex) => {
                html += `<button class="quiz-option" onclick="answerQuiz('${quizId}', ${place.id}, ${qIndex}, ${optIndex})">${opt}</button>`;
            });
            html += `</div>`;
        } else {
            const wasCorrect = answeredQuizzes[quizId] === 'correct';
            html += `<div class="quiz-card">
                       <div class="quiz-header"><p>${q.q}</p></div>
                       <div class="quiz-result ${wasCorrect ? 'correct' : 'wrong'}" style="margin-top:0;">
                         ${wasCorrect ? '✅ Вы ответили верно (+1 балл)' : '❌ Вы не ответили верно'}
                       </div>
                     </div>`;
        }
    });

    html += `<div style="text-align:center; margin:15px 0;">
               <a href="#" onclick="showStartScreen(places.find(p => p.id === ${placeId})); return false;" style="color:var(--tg-theme-hint-color); font-size:14px; text-decoration:underline;">Вернуться к описанию</a>
             </div>`;
    html += `</div>`;

    infoContent.innerHTML = html;
    infoPanel.scrollTop = 0;
    checkQuizCompletion(placeId);
};

// ============================================================
// CHECK COMPLETION
// ============================================================
function checkQuizCompletion(placeId) {
    const place = places.find(p => p.id === placeId);
    const allQuestionsForPlace = place.quiz.length;
    const answeredForPlace = Object.keys(answeredQuizzes).filter(key => key.startsWith(placeId + '_')).length;

    if (answeredForPlace === allQuestionsForPlace) {
        const container = document.getElementById('top-finish-btn-container');
        if (container && !container.hasChildNodes()) {
            container.innerHTML = `
                <div style="text-align:center; margin-bottom:20px; padding:15px; background:#e8f5e9; border-radius:12px; border:2px solid #4caf50; animation:popIn 0.4s;">
                  <h4 style="color:#2e7d32; margin-bottom:10px; font-size:16px;">🎉 Тест завершён!</h4>
                  <button class="action-btn" onclick="goToNextPoint(${placeId})" style="margin-top:0;">Идти к следующей точке ➡</button>
                </div>`;
            infoPanel.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// ============================================================
// ANSWER
// ============================================================
window.answerQuiz = function(quizId, placeId, qIndex, selectedIdx) {
    const place = places.find(p => p.id === placeId);
    if (!place || answeredQuizzes[quizId]) return;

    const question = place.quiz[qIndex];
    const isCorrect = selectedIdx === question.answer;

    if (!attemptsTracker[quizId]) attemptsTracker[quizId] = 0;
    attemptsTracker[quizId]++;

    const quizBox = document.getElementById(`quiz-box-${quizId}`);
    const buttons = quizBox.querySelectorAll('.quiz-option');
    const attemptIndicator = document.getElementById(`attempts-${quizId}`);

    if (isCorrect) {
        playCorrect();
        score++;
        answeredQuizzes[quizId] = 'correct';
        updateProgress();

        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === question.answer) btn.classList.add('correct');
        });

        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#2481cc', '#4caf50', '#ffeb3b'] });

        const resultDiv = document.createElement('div');
        resultDiv.className = 'quiz-result correct';
        resultDiv.textContent = '✅ Верно! +1 балл';
        quizBox.appendChild(resultDiv);
    } else {
        playWrong();
        buttons[selectedIdx].classList.add('wrong');
        buttons[selectedIdx].disabled = true;

        if (attemptsTracker[quizId] >= 2) {
            answeredQuizzes[quizId] = 'wrong';
            updateProgress();

            buttons.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === question.answer) btn.classList.add('correct');
            });

            const resultDiv = document.createElement('div');
            resultDiv.className = 'quiz-result wrong';
            resultDiv.textContent = '❌ Попытки закончились. Правильный ответ выделен.';
            quizBox.appendChild(resultDiv);
        } else {
            attemptIndicator.textContent = 'Осталась 1 попытка';
            attemptIndicator.classList.add('danger');

            const resultDiv = document.createElement('div');
            resultDiv.className = 'quiz-result info';
            resultDiv.id = `msg-${quizId}`;
            resultDiv.textContent = '❌ Неверно. Попробуйте ещё раз!';
            quizBox.appendChild(resultDiv);

            setTimeout(() => {
                const msg = document.getElementById(`msg-${quizId}`);
                if (msg) msg.remove();
                buttons.forEach((btn, idx) => {
                    if (!btn.classList.contains('wrong')) btn.disabled = false;
                });
            }, 1500);
        }
    }

    checkQuizCompletion(placeId);
};

// ============================================================
// NEXT POINT
// ============================================================
window.goToNextPoint = function(currentPlaceId) {
    if (currentUnlockedId === currentPlaceId) {
        currentUnlockedId = currentPlaceId + 1;

        if (currentUnlockedId <= places.length) {
            updateMarkers();
            showToast(`Точка №${currentPlaceId} пройдена! Открыта точка №${currentUnlockedId}.`, 'success');
        } else {
            confetti({ particleCount: 180, spread: 100, origin: { y: 0.6 } });
            showToast(`Маршрут пройден!`, 'success');
        }
    }

    if (currentPlaceId < places.length) {
        const nextPlace = places.find(p => p.id === currentPlaceId + 1);
        showStartScreen(nextPlace);
    } else {
        showFinalReward();
    }
};

// ============================================================
// FINAL REWARD
// ============================================================
window.showFinalReward = function() {
    infoTitle.textContent = "Квест завершён!";

    let rank = "Знаток Сормова";
    let medal = "🥉";
    if (score >= 8) { rank = "Эксперт-краевед"; medal = "🥈"; }
    if (score === totalQuestions) { rank = "Легенда Сормова"; medal = "🥇"; }

    let html = `
        <div class="reward-container">
          <div class="medal-icon">${medal}</div>
          <div class="reward-title">${rank}</div>
          <div class="reward-subtitle">Вы успешно прошли маршрут!</div>
          <div class="reward-score">🏆 Набрано баллов: ${score} из ${totalQuestions}</div>
        </div>`;

    if (window.Telegram && window.Telegram.WebApp) {
        html += `<button class="action-btn" onclick="shareResult('${rank}', ${score})" style="margin-top:20px;">Поделиться в Telegram ✈️</button>`;
    }
    html += `<button class="action-btn secondary" onclick="closePanel()">На главную карту</button>`;

    infoContent.innerHTML = html;
    infoPanel.classList.add('active');
    infoPanel.scrollTop = 0;

    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    (function frame() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return;
        const particleCount = 40 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        requestAnimationFrame(frame);
    })();
};

// ============================================================
// SHARE
// ============================================================
window.shareResult = function(rank, score) {
    const text = `Я прошёл квест по Сормову и получил звание «${rank}»! 🏆 Результат: ${score} из ${totalQuestions}.`;
    const url = `https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${encodeURIComponent(text)}`;
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.openTelegramLink(url);
    } else {
        window.open(url, '_blank');
    }
};

// ============================================================
// CLOSE PANEL
// ============================================================
window.closePanel = function() {
    infoPanel.classList.remove('active');
};

// ============================================================
// INIT
// ============================================================
updateProgress();
