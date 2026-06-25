/**
 * «Руна дня» — виджет для Tilda.
 * Перед подключением задайте window.runaNaDenAjax (см. tilda-runa-dnya-block.html).
 */
;(function bootstrapRunaTilda() {
    window.runaNaDenAjax = window.runaNaDenAjax || {
        images_base: 'images/runy/'
    };

    function runaTildaImagesUrl() {
        var base = runaNaDenAjax.images_base || 'images/runy/';
        if (base.slice(-1) !== '/') {
            base += '/';
        }
        try {
            return new URL(base, window.location.href).href;
        } catch (e) {
            return base;
        }
    }

    /** Трактовки «руна дня» (1–24, старший футарк). Автономный режим без API. */
    var RUNA_DAY_TEXTS = {
        1: '<strong>Феху</strong> — день благоприятен для начинаний и материальных шагов. То, во что вкладываешь силы, может принести отдачу. Не разбрасывайся: выбери одно важное дело и двигай его вперёд.',
        2: '<strong>Уруз</strong> — день силы и выносливости. Опирайся на здоровье, привычки и внутренний стержень. Смелость уместна, но без лишней агрессии: мягкая настойчивость сработает лучше напора.',
        3: '<strong>Турисаз</strong> — возможны острые разговоры или внешнее давление. Не вступай в конфликт первым: поставь границы спокойно и твёрдо. Защита важнее победы любой ценой.',
        4: '<strong>Ансуз</strong> — день знаков, слов и идей. Прислушайся к совету и к тому, что повторяется вокруг. Удачный момент для переговоров, обучения и честного разговора.',
        5: '<strong>Райдо</strong> — день движения и перемен. Дорога, поездка или смена планов могут пойти на пользу. Держи курс, но будь готов скорректировать маршрут по обстоятельствам.',
        6: '<strong>Кеназ</strong> — просветление через факты. То, что было скрыто, может проясниться. Творческая искра сильна: записывай мысли, доводи начатое до видимого результата.',
        7: '<strong>Гебо</strong> — день равного обмена и партнёрства. Дар, услуга или компромисс укрепят отношения. Баланс «даю — получаю» сегодня важнее, чем выгода любой ценой.',
        8: '<strong>Вуньо</strong> — настроение дня может стать легче, если позволишь себе радость без чувства вины. Мелкие приятности и тёплое общение принесут больше, чем ожидал.',
        9: '<strong>Хагалаз</strong> — возможен резкий поворот или неожиданность. Не цепляйся за старый план: освободившееся место откроет новый путь. Спокойствие — лучшая защита.',
        10: '<strong>Наутиз</strong> — день терпения и необходимости. То, чего хочется сейчас, может подождать; зато то, что действительно нужно, станет яснее. Экономь силы и не кори себя за паузу.',
        11: '<strong>Иса</strong> — время замедлиться и не форсировать события. Лучше наблюдать, чем ломать. Пауза не равна поражению: она собирает энергию для следующего шага.',
        12: '<strong>Йера</strong> — день урожая и справедливого итога. То, что посеяно раньше, даёт первые плоды. Труд и регулярность важнее одного рывка.',
        13: '<strong>Эйваз</strong> — стойкость и связь с опытом предков. Опирайся на проверенные методы. День подходит для долгих дел, где нужна выдержка, а не скорость.',
        14: '<strong>Перт</strong> — тайна и скрытый шанс. Не всё стоит выкладывать напоказ. Доверься интуиции в мелочах; судьба может подкинуть неожиданную подсказку.',
        15: '<strong>Альгиз</strong> — защита и поддержка рядом. Будь внимателен к знакам опасности, но не впадай в параною. Хороший день, чтобы попросить помощи у тех, кому доверяешь.',
        16: '<strong>Соулу</strong> — свет, успех и ясность цели. Действуй открыто, не прячь намерений. Энергия дня помогает завершить затянувшееся и почувствовать уверенность.',
        17: '<strong>Тейваз</strong> — честность, долг и справедливость. Поступай так, как совесть подсказывает, даже если это невыгодно. Победа через правду длится дольше.',
        18: '<strong>Беркана</strong> — рост, забота, дом и близкие. Удели время семье, телу, уюту. Новое может «родиться» — проект, идея или примирение.',
        19: '<strong>Эваз</strong> — доверие в паре и согласованное движение. Синхронизируйся с партнёром, коллегой или другом. Резкий одиночный рывок может сбить темп.',
        20: '<strong>Манназ</strong> — день самопознания и людей вокруг. Посмотри на себя со стороны: что улучшить без самобичевания. Общение с «своими» даст опору.',
        21: '<strong>Лагуз</strong> — поток, чувства, подсознание. Сны и импульсы могут быть точными. Не игнорируй интуицию, но проверяй важные решения фактами.',
        22: '<strong>Ингуз</strong> — завершение цикла и зрелость. Хорошо закрыть начатое, навести порядок, отпустить лишнее. Внутреннее спокойствие важнее внешнего шума.',
        23: '<strong>Дагаз</strong> — прорыв и новый рассвет. То, что казалось тупиком, может резко смениться. Будь готов принять перемены — они скорее в плюс.',
        24: '<strong>Одал</strong> — корни, дом, наследие. Вспомни, откуда ты, и что для тебя по-настоящему «своё». День благоприятен для семьи, традиций и опоры на ценности.'
    };

    function getRunaDayText(cardNumber) {
        var n = parseInt(cardNumber, 10);
        if (runaNaDenAjax.local_texts && runaNaDenAjax.local_texts[n]) {
            return runaNaDenAjax.local_texts[n];
        }
        return RUNA_DAY_TEXTS[n] || 'Руна дня молчит — прислушайся к тишине и к своему первому импульсу.';
    }

    function startRunaApp() {
        jQuery(function ($) {
            var $root = $('.runy-tilda-root');
            if (!$root.length) {
                return;
            }
            var rootEl = $root[0];

    var canStart = true; // debounce защита от двойных кликов
    var selectedCardNumber = null; // Номер выбранной карты
    var userQuestion = ''; // Вопрос пользователя
    var webhookResponse = null; // Ответ от webhook
    var isLoadingAnswer = false; // Флаг загрузки ответа

    // Защита от ботов
    var mouseActivityDetected = false;
    var mouseMovements = 0;
    var firstInteractionTime = null;

    // Инициализация защиты от ботов
    function initBotProtection() {
        // Отслеживание движения мыши
        $(document).on('mousemove', function() {
            mouseActivityDetected = true;
            mouseMovements++;
            if (!firstInteractionTime) {
                firstInteractionTime = Date.now();
            }
        });

        // Отслеживание касаний для мобильных
        $(document).on('touchstart', function() {
            mouseActivityDetected = true;
            if (!firstInteractionTime) {
                firstInteractionTime = Date.now();
            }
        });

        // Отслеживание клика
        $(document).on('click', function() {
            if (!firstInteractionTime) {
                firstInteractionTime = Date.now();
            }
        });
    }

    // Проверка, является ли устройство мобильным
    function isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               window.matchMedia("(max-width: 768px)").matches ||
               'ontouchstart' in window;
    }

    // Функция валидации вопроса
    function validateQuestion(question) {
        if (question.length > 500) {
            return false;
        }

        // Базовая проверка на недопустимые символы
        var forbidden = /<script>|<\/script>|javascript:|onclick|onerror/gi;
        if (forbidden.test(question)) {
            return false;
        }

        return true;
    }

    // Функция перемешивания массива (алгоритм Фишера-Йетса)
    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // Функция создания веера карт
    function createCardFan() {
        let fan = rootEl.querySelector('#runy-fan');

        // Клонируем элемент для удаления всех старых обработчиков
        const newFan = fan.cloneNode(false);
        fan.parentNode.replaceChild(newFan, fan);
        fan = newFan; // Используем новый элемент дальше

        const totalCards = 24;
        const screenWidth = window.innerWidth;

        // Адаптивный радиус в зависимости от ширины экрана
        let radius, totalAngle, slideDistance, flyDistance;
        if (screenWidth <= 320) {
            radius = 75;
            totalAngle = 90;
            slideDistance = 150;
            flyDistance = 400;
        } else if (screenWidth <= 390) {
            radius = 95;
            totalAngle = 90;
            slideDistance = 170;
            flyDistance = 450;
        } else if (screenWidth <= 480) {
            radius = 115;
            totalAngle = 90;
            slideDistance = 200;
            flyDistance = 500;
        } else if (screenWidth <= 768) {
            radius = 155;
            totalAngle = 90;
            slideDistance = 230;
            flyDistance = 550;
        } else {
            radius = 250;
            totalAngle = 90;
            slideDistance = 300;
            flyDistance = 600;
        }

        const pluginUrl = runaTildaImagesUrl();

        // Создаем массив номеров карт и перемешиваем его
        const cardNumbers = Array.from({length: totalCards}, (_, i) => i + 1);
        const shuffledCards = shuffleArray(cardNumbers);

        // Функция расчета позиции карты по дуге
        const calculateArcPosition = (index) => {
            const startAngle = -(totalAngle / 2);
            const angle = startAngle + (totalAngle / (totalCards - 1)) * index;
            const angleRad = angle * Math.PI / 180;
            const x = Math.sin(angleRad) * radius;
            const y = -Math.cos(angleRad) * radius + radius;
            return { x, y, angle };
        };

        let canSelectCard = false;
        let touchHandled = false;

        // Функция выбора карты (вынесена из цикла для event delegation)
        const selectCard = (cardElement) => {
            if (!canSelectCard) return;

            // Генерируем случайный номер карты от 1 до 36 (псевдо-выбор)
            selectedCardNumber = Math.floor(Math.random() * 24) + 1;
            canSelectCard = false;

            // СРАЗУ отправляем запрос на webhook с выбранной картой
            isLoadingAnswer = true;
            sendQuestionToWebhook(userQuestion, selectedCardNumber);

            const allCards = rootEl.querySelectorAll('.runy-card');

            // Выбранная карта улетает вверх с переворотом
            cardElement.style.zIndex = '1000';
            cardElement.style.transition = 'transform 0.8s ease-out, opacity 0.8s ease-out';
            cardElement.querySelector('.runy-card-inner').style.transition = 'transform 0.2s ease-out';
            cardElement.querySelector('.runy-card-inner').style.transform = 'rotateY(80deg)';
            cardElement.style.transform = 'translate(0, -' + flyDistance + 'px) rotateZ(' + (Math.random() * 60 - 30) + 'deg) scale(1.2)';
            cardElement.style.opacity = '0';

            // Остальные карты падают вниз
            allCards.forEach((c, idx) => {
                if (c !== cardElement) {
                    setTimeout(() => {
                        c.style.transition = 'transform 0.6s ease-in, opacity 0.6s ease-in';
                        c.style.transform = 'translate(' + (Math.random() * 200 - 100) + 'px, ' + (slideDistance + 200) + 'px) rotate(' + (Math.random() * 60 - 30) + 'deg)';
                        c.style.opacity = '0';
                    }, idx * 15);
                }
            });

            // После складывания веера показываем выпавшую карту
            setTimeout(() => {
                $root.find('.runy-wrapper').fadeOut(500);
                // Показываем карту через 900ms от клика
                setTimeout(() => {
                    showAnswerWithCard(webhookResponse, selectedCardNumber);
                }, 300);
            }, 600);
        };

        for (let i = 0; i < totalCards; i++) {
            const cardNumber = shuffledCards[i];
            const { x, y, angle } = calculateArcPosition(i);

            const card = document.createElement('div');
            card.className = 'runy-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', 'Карта ' + cardNumber);
            card.setAttribute('data-card-number', cardNumber); // Сохраняем номер карты
            // Начальная позиция - все карты в центре снизу
            card.style.transform = 'translate(0, ' + slideDistance + 'px) rotate(0deg)';
            card.style.opacity = '0';

            const cardInner = document.createElement('div');
            cardInner.className = 'runy-card-inner';

            const backFace = document.createElement('div');
            backFace.className = 'runy-face runy-back';
            backFace.style.backgroundImage = 'url(' + pluginUrl + 'back.png)';
            backFace.style.backgroundColor = '#4a5568'; // Fallback цвет если картинка не загрузится

            const frontFace = document.createElement('div');
            frontFace.className = 'runy-face runy-front';
            frontFace.style.backgroundImage = 'url(' + pluginUrl + cardNumber + '.png)';
            frontFace.style.backgroundColor = '#764ba2'; // Fallback цвет если картинка не загрузится

            cardInner.appendChild(backFace);
            cardInner.appendChild(frontFace);
            card.appendChild(cardInner);
            fan.appendChild(card);

            // Анимация выезда снизу и раскладывания по дуге
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translate(' + x + 'px, ' + y + 'px) rotate(' + angle + 'deg)';
            }, 300 + i * 20);
        }

        // Event delegation - один обработчик на родителе вместо 108 на картах
        fan.addEventListener('click', function(e) {
            const card = e.target.closest('.runy-card');
            if (!card || !canSelectCard || touchHandled) return;
            selectCard(card);
        });

        fan.addEventListener('touchstart', function(e) {
            const card = e.target.closest('.runy-card');
            if (!card || !canSelectCard || touchHandled) return;

            e.preventDefault();
            e.stopPropagation();
            touchHandled = true;

            setTimeout(() => {
                selectCard(card);
                touchHandled = false;
            }, 100);
        }, { passive: false });

        fan.addEventListener('keydown', function(e) {
            const card = e.target.closest('.runy-card');
            if (!card || !canSelectCard) return;

            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectCard(card);
            }
        });

        // Разрешаем выбор карты после полного раскрытия веера
        setTimeout(() => {
            canSelectCard = true;
        }, 300 + totalCards * 20 + 600);
    }

    // Старая функция waitForAnswer удалена - используется новая логика в showAnswerWithCard

    // Функция ожидания ответа от webhook через Promise + setTimeout/setInterval
    function waitForWebhookResponse(timeout) {
        return new Promise((resolve, reject) => {
            let timeoutId;
            let checkIntervalId;

            // Проверяем сразу
            if (webhookResponse !== null) {
                resolve(webhookResponse);
                return;
            }

            // Устанавливаем таймаут на максимальное время ожидания
            timeoutId = setTimeout(() => {
                clearInterval(checkIntervalId);
                reject(new Error('Timeout'));
            }, timeout);

            // Проверяем переменную каждые 100ms (10 раз в секунду вместо 60)
            checkIntervalId = setInterval(() => {
                if (webhookResponse !== null) {
                    clearTimeout(timeoutId);
                    clearInterval(checkIntervalId);
                    resolve(webhookResponse);
                }
            }, 100);
        });
    }

    function sendQuestionToWebhook(question, cardNumber) {
        isLoadingAnswer = true;
        var answer = getRunaDayText(cardNumber);
        setTimeout(function () {
            webhookResponse = answer;
            isLoadingAnswer = false;
        }, 150);
    }

    function showAnswerWithCard(text, cardNumber) {
        const pluginUrl = runaTildaImagesUrl();

        // Показываем блок с картой
        $root.find('.runy-revealed-wrapper').css('display', 'flex');

        // Устанавливаем изображение выбранной карты
        const revealedCard = rootEl.querySelector('#runy-revealed-card');
        revealedCard.style.backgroundImage = 'url(' + pluginUrl + cardNumber + '.png)';
        revealedCard.style.backgroundColor = '#764ba2'; // Fallback цвет если картинка не загрузится

        // Сбрасываем трансформацию для начала анимации
        revealedCard.style.transform = 'translateY(-600px) scale(0.5) rotate(15deg)';
        revealedCard.style.opacity = '0';

        // Запускаем анимацию падения с отскоком
        setTimeout(() => {
            $root.find('#runy-revealed-card').addClass('show');
        }, 100);

        // Ждем 2000ms перед показом текста/прелоадера
        setTimeout(() => {
            // Проверяем, получен ли уже ответ
            if (text && text !== null) {
                // Ответ уже был получен - показываем текст сразу (HTML санитизирован в PHP)
                $root.find('#runy-reveal-text').html(text).addClass('show');
                $root.find('#runy-ask-again').fadeIn(500);
            } else if (webhookResponse !== null) {
                // Ответ пришел за время ожидания - показываем текст без прелоадера (HTML санитизирован в PHP)
                $root.find('#runy-reveal-text').html(webhookResponse).addClass('show');
                $root.find('#runy-ask-again').fadeIn(500);
            } else {
                // Ответа нет - показываем прелоадер в revealed-wrapper
                $root.find('.runy-revealed-wrapper').append($root.find('.runy-loading'));
                $root.find('.runy-loading').removeClass('runy-invisible').css('display', 'flex').show();

                // Ждем ответ максимум 10 секунд через Promise
                waitForWebhookResponse(10000)
                    .then(function(answer) {
                        // Ответ получен - скрываем прелоадер
                        $root.find('.runy-loading').fadeOut(300, function() {
                            $root.find('.runy-loading').addClass('runy-invisible');
                        });

                        // Показываем текст (HTML санитизирован в PHP)
                        setTimeout(() => {
                            $root.find('#runy-reveal-text').html(answer).addClass('show');
                            $root.find('#runy-ask-again').fadeIn(500);
                        }, 400);
                    })
                    .catch(function(error) {
                        // Таймаут - показываем сообщение об ошибке
                        $root.find('.runy-loading').fadeOut(300, function() {
                            $root.find('.runy-loading').addClass('runy-invisible');
                        });

                        setTimeout(() => {
                            $root.find('#runy-reveal-text').html('Гадалка временно недоступна. Попробуй позже.').addClass('show');
                            $root.find('#runy-ask-again').fadeIn(500);
                        }, 400);
                    });
            }
        }, 2000);
    }

    function showAnswer(text) {
        // Плавно скрываем прелоадер
        $root.find('.runy-loading').fadeOut(500, function() {
            $root.find('.runy-loading').addClass('runy-invisible');

            // Показываем ответ с плавным появлением
            $root.find('#runy-answer-block').html(text).css('opacity', 0).show();
            $root.find('#runy-answer-block').animate({opacity: 1}, 1000, function() {
                // Показываем кнопку "Спросить еще раз"
                setTimeout(function() {
                    $root.find('#runy-ask-again').fadeIn(500);
                }, 500);
            });
        });
    }

    function showError(message) {
        $root.find('.runy-question').addClass('shake');
        $root.find('#runy-question__repeat').text(message).addClass('runy-question__repeat-red').show();

        // Разблокируем поле ввода при ошибке
        $root.find('#runy-question__input').prop('disabled', false);

        setTimeout(function() {
            $root.find('.runy-question').removeClass('shake');
            $root.find('#runy-question__repeat').fadeOut(3000, function() {
                $root.find('#runy-question__repeat').removeClass('runy-question__repeat-red');
                canStart = true; // Разрешаем повторную попытку
            });
        }, 600);
    }


    function startQuestion() {
        // Debounce защита
        if (!canStart) return;

        // Блокируем повторные клики
        canStart = false;

        // Плавно скрываем кнопку и показываем веер карт
        $root.find('#runy-getanswer').fadeOut(300, function() {
            // После исчезновения показываем веер карт
            $root.find('.runy-wrapper').css({
                'display': 'flex',
                'opacity': '1'
            }).addClass('show');
            createCardFan();
        });
    }

    function checkUserLimit() {
        // Только локальные трактовки - показываем кнопку "Начать гадание"
        $root.find('#runy-getanswer').show();
        canStart = true;
    }

    // Обработчик кнопки "Получить ответ"
    $root.find('#runy-getanswer').on('click', function() {
        startQuestion();
    });


    // Обработчик кнопки "Спросить еще раз"
    $root.find('#runy-ask-again').on('click', function () {
        var $askAgainBtn = $(this);
        reloadQuestion($askAgainBtn);
    });

    function reloadQuestion($askAgainBtn) {
        // На мобильных сначала прокручиваем к карте
        if (isMobileDevice()) {
            const revealedCard = rootEl.querySelector('#runy-revealed-card');
            const cardRect = revealedCard.getBoundingClientRect();
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const cardCenter = cardRect.top + scrollTop - (window.innerHeight / 2) + (cardRect.height / 2);

            $('html, body').animate({
                scrollTop: cardCenter
            }, 400, function() {
                // После прокрутки начинаем скрывать элементы
                hideAndReload($askAgainBtn);
            });
        } else {
            // На десктопе сразу скрываем
            hideAndReload($askAgainBtn);
        }
    }

    function hideAndReload($askAgainBtn) {
        // Скрываем все элементы одновременно
        $askAgainBtn.fadeOut(300);
        $root.find('#runy-reveal-text').fadeOut(300);
        $root.find('#runy-revealed-card').fadeOut(300, function() {
            $root.find('#runy-reveal-text').removeClass('show');
            $root.find('#runy-revealed-card').removeClass('show');
            $root.find('.runy-revealed-wrapper').hide();
            $root.find('#runy-answer-block').hide();

            // Сбрасываем стили выбранной карты и текста
            const revealedCard = rootEl.querySelector('#runy-revealed-card');
            revealedCard.style.transform = '';
            revealedCard.style.opacity = '';
            revealedCard.style.transition = '';
            revealedCard.style.backgroundImage = '';
            revealedCard.style.display = '';

            const revealText = rootEl.querySelector('#runy-reveal-text');
            revealText.style.display = '';
            revealText.style.opacity = '';

            // Сбрасываем веер карт полностью
            $root.find('.runy-wrapper').removeClass('show').css({
                'display': 'none',
                'opacity': '0'
            });
            $root.find('.runy-choose-card-text').removeClass('show hide');
            $root.find('#runy-fan').html('');

            // Сбрасываем состояния
            selectedCardNumber = null;
            userQuestion = '';
            webhookResponse = null;
            isLoadingAnswer = false;

            // Только локальные трактовки - показываем только кнопку
            $root.find('#runy-getanswer').fadeIn(300);
            canStart = true;
        });
    }

    // Инициализируем защиту от ботов
    initBotProtection();

    // Проверяем лимит при загрузке страницы
    checkUserLimit();

        });
    }

    if (window.jQuery) {
        startRunaApp();
    } else {
        var jq = document.createElement('script');
        jq.src = 'vendor/jquery-3.7.1.min.js';
        jq.onload = startRunaApp;
        document.head.appendChild(jq);
    }
})();
