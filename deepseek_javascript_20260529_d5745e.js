// ---------- База вопросов, вариантов ответов и персонализированных ответов ----------
const questionsData = [
    {
        question: "💗 Какое слово лучше всего описывает ваши чувства прямо сейчас?",
        answers: [
            { text: "🔥 Страсть", emoji: "🔥", response: "Ваше сердце пылает! Любовь с искрой — самая яркая глава ✨" },
            { text: "🌿 Нежность", emoji: "🌸", response: "Нежная любовь расцветает, как лепестки роз. Это волшебно 🤍" },
            { text: "⭐ Вдохновение", emoji: "✨", response: "Вдохновляющая любовь творит чудеса. Вы на верном пути!" },
            { text: "🌙 Тайна", emoji: "🌙", response: "Таинственная привязанность обещает удивительные повороты ✨🔮" }
        ]
    },
    {
        question: "💖 Что для вас важнее всего в отношениях?",
        answers: [
            { text: "🤝 Доверие", emoji: "🔐", response: "Доверие — фундамент вечной любви. Ваша пара может всё преодолеть." },
            { text: "🎉 Юмор", emoji: "😂", response: "Смех продлевает любовь! Вы умеете находить радость вместе." },
            { text: "💬 Откровенность", emoji: "🗝️", response: "Честность создаёт глубокую связь. Это бесценно!" },
            { text: "🤗 Забота", emoji: "🤲", response: "Забота согревает сердца. Вы дарите тепло и получаете его вдвойне." }
        ]
    },
    {
        question: "💘 Какое свидание вы бы выбрали для романтики?",
        answers: [
            { text: "🌅 Закат на пляже", emoji: "🏖️", response: "Романтика у моря обещает поцелуй при закате! Очень страстно." },
            { text: "🍽️ Уютный ужин", emoji: "🍷", response: "Искры под свечами — идеальная атмосфера для признаний в любви." },
            { text: "🎨 Совместное творчество", emoji: "🎨", response: "Креатив сближает, вы создадите нечто прекрасное вместе!" },
            { text: "🚲 Прогулка под звёздами", emoji: "🌠", response: "Ночная прогулка полна магии и тихих обещаний." }
        ]
    },
    {
        question: "💌 Какой жест любви для вас самый сильный?",
        answers: [
            { text: "✉️ Неожиданное письмо", emoji: "💌", response: "Слова, написанные от сердца, запоминаются навсегда. Вы романтик!" },
            { text: "🎁 Сюрприз", emoji: "🎁", response: "Маленькое чудо — проявление заботы. Ваша любовь игрива и нежна." },
            { text: "🤲 Поддержка в трудный час", emoji: "🫂", response: "Быть рядом — настоящая глубина чувств. Это бесценно." },
            { text: "💋 Нежный поцелуй", emoji: "😚", response: "Поцелуи без повода говорят громче слов. Романтика в воздухе!" }
        ]
    },
    {
        question: "💗 Закончи фразу: 'Любовь — это...'",
        answers: [
            { text: "🌅 Свобода", emoji: "🕊️", response: "Любовь как крылья — вдохновляет и дарит легкость. Прекрасный выбор!" },
            { text: "🔥 Химия", emoji: "⚡", response: "О да! Та самая невероятная химия между сердцами. Электризует ✨" },
            { text: "🏡 Дом", emoji: "🏠", response: "Там, где любовь — там и дом. Уютное и верное чувство." },
            { text: "🌟 Приключение", emoji: "🗺️", response: "Любовь-приключение обещает массу ярких моментов. Вперёд!" }
        ]
    }
];

// ---------------------------------------------
// Состояние приложения
let currentIndex = 0;          // индекс текущего вопроса (0...4)
let answered = false;          // был ли уже дан ответ на текущий вопрос
let selectedAnswerIndex = -1;  // индекс выбранного ответа (если ответили)

// DOM элементы
const questionTextEl = document.getElementById('questionText');
const answersContainer = document.getElementById('answersContainer');
const responseArea = document.getElementById('responseArea');
const responseTextSpan = document.getElementById('responseText');
const nextBtn = document.getElementById('nextBtn');
const counterDisplay = document.getElementById('counterDisplay');

// Вспомогательная функция — обновить счетчик
function updateCounter() {
    counterDisplay.innerText = `❤️ Вопрос ${currentIndex + 1} из ${questionsData.length} ❤️`;
}

// Функция анимации для появления ответа (добавляет класс и потом убирает)
function animateResponseBlock() {
    responseArea.style.display = 'block';
    responseArea.classList.remove('fade-response');
    // форсируем reflow для перезапуска анимации
    void responseArea.offsetWidth;
    responseArea.classList.add('fade-response');
}

// отображаем текущий вопрос и сбрасываем состояние ответа
function renderCurrentQuestion() {
    // обновляем состояние ответа — сброс выбора
    answered = false;
    selectedAnswerIndex = -1;
    const currentQ = questionsData[currentIndex];

    // отображаем текст вопроса
    questionTextEl.innerHTML = `<span class="emoji-q">💗</span> ${currentQ.question}`;

    // генерируем кнопки ответов с анимациями нажатия
    let answersHtml = '';
    currentQ.answers.forEach((ans, idx) => {
        answersHtml += `
            <button class="answer-btn" data-answer-idx="${idx}">
                <span class="btn-icon">${ans.emoji}</span>
                <span>${ans.text}</span>
            </button>
        `;
    });
    answersContainer.innerHTML = answersHtml;

    // скрываем область с ответом (пока не выбрали)
    responseArea.style.display = 'none';
    // при смене вопроса убираем текст ответа
    responseTextSpan.innerText = '';

    // Добавляем обработчики на кнопки (анимация нажатия встроена через :active, но также обрабатываем выбор)
    const btns = document.querySelectorAll('.answer-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Предотвращаем множественные ответы на один вопрос
            if (answered) {
                // маленькая вибро-анимация если уже отвечено: простая подсказка
                const fakeBtn = e.currentTarget;
                fakeBtn.style.transform = 'translateY(2px)';
                setTimeout(() => { fakeBtn.style.transform = ''; }, 100);
                return;
            }
            const idxAttr = btn.getAttribute('data-answer-idx');
            if (idxAttr !== null) {
                const ansIdx = parseInt(idxAttr, 10);
                handleAnswer(ansIdx);
            }
        });
    });
}

// Обработка выбора ответа
function handleAnswer(answerIndex) {
    if (answered) return; // уже отвечали на этот вопрос
    
    const currentQ = questionsData[currentIndex];
    const selectedAnswer = currentQ.answers[answerIndex];
    if (!selectedAnswer) return;

    answered = true;
    selectedAnswerIndex = answerIndex;

    // Показываем персонализированный ответ
    const responseMsg = selectedAnswer.response;
    // вставляем с эмодзи
    responseTextSpan.innerHTML = `${selectedAnswer.emoji} ${responseMsg} ${selectedAnswer.emoji}`;
    
    // анимация появления области ответа
    animateResponseBlock();

    // дополнительная анимация для самой области ответа (доп. мерцание сердечек)
    const respMsgDiv = document.getElementById('responseMessage');
    if (respMsgDiv) {
        // Добавляем маленький эффект "пульсации" к тексту
        respMsgDiv.style.transform = 'scale(1.02)';
        setTimeout(() => {
            if (respMsgDiv) respMsgDiv.style.transform = '';
        }, 200);
    }

    // также можно добавить конфетти эффект? (но легкий) – просто дополнительная радость
    createLittleSparkles();
}

// небольшая анимация искр (чисто для любовного настроения)
function createLittleSparkles() {
    // создаём временный элемент с сердечками вокруг области ответа (не перегружаем)
    const responseBlock = document.getElementById('responseArea');
    if (!responseBlock) return;
    for (let i = 0; i < 6; i++) {
        const spark = document.createElement('span');
        spark.innerHTML = ['❤️', '💖', '💗', '💘', '💝', '✨'][Math.floor(Math.random() * 5)];
        spark.style.position = 'absolute';
        spark.style.fontSize = `${16 + Math.random() * 14}px`;
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '20';
        spark.style.opacity = '0.9';
        const rect = responseBlock.getBoundingClientRect();
        const startX = rect.left + Math.random() * rect.width;
        const startY = rect.top + Math.random() * rect.height;
        spark.style.left = `${startX}px`;
        spark.style.top = `${startY}px`;
        spark.style.position = 'fixed';
        spark.style.transition = 'all 0.6s ease-out';
        document.body.appendChild(spark);
        // анимация разлета
        requestAnimationFrame(() => {
            spark.style.transform = `translate(${(Math.random() - 0.5) * 60}px, ${-30 - Math.random() * 40}px) rotate(${Math.random() * 40 - 20}deg)`;
            spark.style.opacity = '0';
        });
        setTimeout(() => {
            if (spark && spark.remove) spark.remove();
        }, 700);
    }
}

// Переход к следующему вопросу
function nextQuestion() {
    // Если текущий вопрос еще не отвечен, то легкое предупреждение с анимацией встряски
    if (!answered) {
        shakeQuestionArea();
        return;
    }

    // если это был не последний вопрос — увеличиваем индекс
    if (currentIndex + 1 < questionsData.length) {
        currentIndex++;
        renderCurrentQuestion();
        updateCounter();
    } else {
        // Это был последний вопрос, показываем финальную карточку-поздравление
        showFinalLoveMessage();
    }
}

// Эффект "встряски", если не выбран ответ
function shakeQuestionArea() {
    const qArea = document.querySelector('.question-area');
    if (!qArea) return;
    qArea.style.transform = 'translateX(4px)';
    setTimeout(() => { if(qArea) qArea.style.transform = 'translateX(-4px)'; }, 50);
    setTimeout(() => { if(qArea) qArea.style.transform = 'translateX(2px)'; }, 100);
    setTimeout(() => { if(qArea) qArea.style.transform = 'translateX(0)'; }, 150);
    // также небольшая вибрация кнопки следующей? мило
    const next = document.getElementById('nextBtn');
    if (next) {
        next.style.transform = 'translateY(2px)';
        setTimeout(() => { if(next) next.style.transform = ''; }, 120);
    }
    // дополнительно показываем подсказку на секунду
    const tempHint = document.createElement('div');
    tempHint.innerText = '💭 Сначала выбери ответ 💭';
    tempHint.style.position = 'fixed';
    tempHint.style.bottom = '30%';
    tempHint.style.left = '50%';
    tempHint.style.transform = 'translateX(-50%)';
    tempHint.style.backgroundColor = '#ff9fbb';
    tempHint.style.color = 'white';
    tempHint.style.padding = '8px 20px';
    tempHint.style.borderRadius = '60px';
    tempHint.style.fontWeight = 'bold';
    tempHint.style.fontSize = '0.9rem';
    tempHint.style.zIndex = '1000';
    tempHint.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    tempHint.style.backdropFilter = 'blur(6px)';
    document.body.appendChild(tempHint);
    setTimeout(() => {
        if (tempHint) tempHint.style.opacity = '0';
        setTimeout(() => { if (tempHint && tempHint.remove) tempHint.remove(); }, 300);
    }, 1500);
}

// Финальное сообщение — любовный итог (с кнопкой рестарта)
function showFinalLoveMessage() {
    // сохраняем html и заменяем интерфейс на финальный экран
    const appContainer = document.getElementById('app');
    // создаём эффектное поздравление внутри карточки
    const finalHtml = `
        <div style="text-align: center; padding: 18px 6px;">
            <div style="font-size: 4rem; animation: heartbeat 1s infinite;">💞💖💞</div>
            <h2 style="color: #b32d5a; margin: 20px 0 12px; font-size: 1.9rem;">Вы прошли сердцем ❤️</h2>
            <p style="background: #fff0f3; border-radius: 48px; padding: 20px; font-size: 1.2rem; color:#a13e60;">
                ✨ Спасибо за ваши чувства! ✨<br>
                Каждый ответ — это шаг к пониманию любви.<br>
                <span style="display: inline-block; margin-top: 12px;">🌸 Пусть ваше сердце всегда поёт 🌸</span>
            </p>
            <button id="restartLoveBtn" style="background:#ff80a5; border:none; padding: 14px 28px; border-radius: 50px; font-size:1.2rem; font-weight:bold; color:white; margin-top:24px; box-shadow:0 6px 0 #b14465; cursor:pointer; transition:0.07s linear;">💘 Пройти заново 💘</button>
            <div style="margin-top: 28px; font-size:0.75rem; color:#ac5a78">Любовь живет в каждом вопросе 🌹</div>
        </div>
    `;
    // сохраняем внутренности карточки, кроме заголовка? проще заменить innerHTML карточки, но оставим тот же контейнер love-card
    const loveCardInner = document.querySelector('.love-card');
    if (loveCardInner) {
        // очищаем и вставляем финал
        loveCardInner.innerHTML = finalHtml;
        // добавляем обработчик рестарта
        const restartBtn = document.getElementById('restartLoveBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                resetGame();
            });
            // анимация нажатия кнопки
            restartBtn.addEventListener('mousedown', () => {
                restartBtn.style.transform = 'translateY(4px)';
                restartBtn.style.boxShadow = '0 2px 0 #b14465';
            });
            restartBtn.addEventListener('mouseup', () => {
                restartBtn.style.transform = '';
                restartBtn.style.boxShadow = '0 6px 0 #b14465';
            });
            restartBtn.addEventListener('mouseleave', () => {
                restartBtn.style.transform = '';
                restartBtn.style.boxShadow = '0 6px 0 #b14465';
            });
            // для тач-устройств
            restartBtn.addEventListener('touchstart', () => {
                restartBtn.style.transform = 'translateY(4px)';
                restartBtn.style.boxShadow = '0 2px 0 #b14465';
            });
            restartBtn.addEventListener('touchend', () => {
                restartBtn.style.transform = '';
                restartBtn.style.boxShadow = '0 6px 0 #b14465';
            });
        }
    }
}

// Функция полного сброса игры
function resetGame() {
    // пересоздаём стандартный DOM
    location.reload(); // самый надёжный способ вернуть чистый интерфейс с сохранением стилей и данных
    // но можно и руками, но проще перезагрузка, чтобы все обработчики обновились.
    // так как анимации и вопросы сбросятся корректно.
}

// Инициализация: слушатель кнопки "следующий"
function init() {
    renderCurrentQuestion();
    updateCounter();

    nextBtn.addEventListener('click', nextQuestion);
    // отдельная анимация нажатия на nextBtn (уже есть через :active, но добавим также тактильный эффект)
    nextBtn.addEventListener('touchstart', (e) => {
        // дополнительно не мешаем
    });
}

// Запускаем приложение
init();