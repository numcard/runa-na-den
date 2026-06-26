/**
 * «Руна дня» — виджет без jQuery (vanilla JS).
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

    var RUNA_DAY_TEXTS = {
        1: '<strong>Феху</strong> — на зелёном лугу монеты, зерно и корова — карта достатка. Материальный шаг сейчас оправдан: то, во что вкладываешь силы, принесёт отдачу. Не разбрасывайся — выбери одно дело и двигай его вперёд.',
        2: '<strong>Уруз</strong> — валькирия с мечом на коне — чистая сила и выносливость. Опирайся на здоровье, привычки и внутренний стержень. Смелость уместна, но без лишней агрессии: мягкая настойчивость сработает лучше напора.',
        3: '<strong>Турс</strong> — репейник с шипами и крепость вдали: границы на страже. Возможны острые разговоры или внешнее давление. Не вступай в конфликт первым — поставь границы спокойно и твёрдо. Защита важнее победы любой ценой.',
        4: '<strong>Ансуз</strong> — старец-мудрец с посохом на лесной опушке — голос знания. День знаков, слов и идей. Прислушайся к тому, что повторяется вокруг. Удачный момент для переговоров, обучения и честного разговора.',
        5: '<strong>Райдо</strong> — дорога, уходящая в лес, и всадник на пути — движение вперёд. Поездка или смена планов пойдут на пользу. Держи курс, но будь готов скорректировать маршрут по обстоятельствам.',
        6: '<strong>Кеназ</strong> — факел, горящий в ночи, разгоняет тьму — свет истины. То, что было скрыто, может проясниться. Творческая искра сильна: записывай мысли, доводи начатое до видимого результата.',
        7: '<strong>Гебо</strong> — две руки встречаются, передавая дар — равный обмен. Услуга или компромисс укрепят отношения. Баланс «даю — получаю» сегодня важнее, чем выгода любой ценой.',
        8: '<strong>Вуньо</strong> — радуга, бабочки и цветущий луг: лёгкость и радость. Позволь себе радость без чувства вины. Мелкие приятности и тёплое общение принесут больше, чем ожидал.',
        9: '<strong>Хагалаз</strong> — разрушенный мост, камни и град — внезапный удар стихии. Возможен резкий поворот. Не цепляйся за старый план: освободившееся место откроет новый путь. Спокойствие — лучшая защита.',
        10: '<strong>Наутиз</strong> — скованные руки и тлеющий огонь — время терпения. То, чего хочется сейчас, может подождать; зато то, что действительно нужно, станет яснее. Экономь силы и не кори себя за паузу.',
        11: '<strong>Иса</strong> — ледяные кристаллы и сосульки: всё замерло. Замедлись и не форсируй события. Лучше наблюдать, чем ломать. Пауза не равна поражению — она собирает энергию для следующего шага.',
        12: '<strong>Йера</strong> — золотая пшеница и колесо года — урожай созрел. То, что посеяно раньше, даёт первые плоды. Труд и регулярность важнее одного рывка.',
        13: '<strong>Эйваз</strong> — древо с могучими корнями — Иггдрасиль, опора миров. Опирайся на проверенные методы и опыт предков. День подходит для долгих дел, где нужна выдержка, а не скорость.',
        14: '<strong>Перт</strong> — чаша, из которой поднимается туман, и луна — тайна и скрытый шанс. Не всё стоит выкладывать напоказ. Доверься интуиции в мелочах; судьба может подкинуть неожиданную подсказку.',
        15: '<strong>Альгиз</strong> — лось с ветвистыми рогами на страже — защита рядом. Будь внимателен к знакам опасности, но не впадай в паранойю. Хороший день, чтобы попросить помощи у тех, кому доверяешь.',
        16: '<strong>Соулу</strong> — яркое солнце в зените — свет, успех и ясность цели. Действуй открыто, не прячь намерений. Энергия дня помогает завершить затянувшееся и почувствовать уверенность.',
        17: '<strong>Тейваз</strong> — меч, устремлённый вверх, и воинский шлем — честь и долг. Поступай так, как совесть подсказывает, даже если это невыгодно. Победа через правду длится дольше.',
        18: '<strong>Беркана</strong> — мать с ребёнком у берёзы, гнездо с птенцами — рост и забота. Удели время семье, телу, дому. Новое может «родиться» — проект, идея или примирение.',
        19: '<strong>Эваз</strong> — два коня в упряжке, колесница — доверие и согласованность. Синхронизируйся с партнёром, коллегой или другом. Резкий одиночный рывок может сбить темп.',
        20: '<strong>Манназ</strong> — фигуры людей, взявшихся за руки в круге — единство и самопознание. Посмотри на себя со стороны: что улучшить без самобичевания. Общение с «своими» даст опору.',
        21: '<strong>Лагуз</strong> — волны, рыба и луна над водой — поток чувств и подсознание. Сны и импульсы могут быть точными. Не игнорируй интуицию, но проверяй важные решения фактами.',
        22: '<strong>Ингуз</strong> — созревшие колосья и яйцо — завершение цикла. Хорошо закрыть начатое, навести порядок, отпустить лишнее. Внутреннее спокойствие важнее внешнего шума.',
        23: '<strong>Дагаз</strong> — солнце встаёт над горами, бабочка расправляет крылья — прорыв и новый рассвет. То, что казалось тупиком, может резко смениться. Будь готов принять перемены — они скорее в плюс.',
        24: '<strong>Одал</strong> — рунический камень, дом и родовое древо — корни и наследие. Вспомни, откуда ты, и что для тебя по-настоящему «своё». День благоприятен для семьи, традиций и опоры на ценности.'
    };

    function getRunaDayText(cardNumber) {
        var n = parseInt(cardNumber, 10);
        if (runaNaDenAjax.local_texts && runaNaDenAjax.local_texts[n]) {
            return runaNaDenAjax.local_texts[n];
        }
        return RUNA_DAY_TEXTS[n] || 'Руна дня молчит — прислушайся к тишине и к своему первому импульсу.';
    }

    function fadeOut(el, ms, cb) {
        if (!el) {
            if (cb) cb();
            return;
        }
        el.style.transition = 'opacity ' + ms + 'ms ease';
        el.style.opacity = '0';
        setTimeout(function () {
            el.style.display = 'none';
            el.style.transition = '';
            if (cb) cb();
        }, ms);
    }

    function fadeIn(el, ms, display, cb) {
        if (!el) {
            if (cb) cb();
            return;
        }
        el.style.display = display || 'block';
        el.style.opacity = '0';
        requestAnimationFrame(function () {
            el.style.transition = 'opacity ' + ms + 'ms ease';
            el.style.opacity = '1';
        });
        setTimeout(function () {
            el.style.transition = '';
            if (cb) cb();
        }, ms);
    }

    function startRunaApp() {
        var rootEl = document.querySelector('.runy-tilda-root');
        if (!rootEl) {
            return;
        }

        function q(sel) {
            return rootEl.querySelector(sel);
        }

        var canStart = true;
        var selectedCardNumber = null;
        var userQuestion = '';
        var webhookResponse = null;
        var isLoadingAnswer = false;
        var firstInteractionTime = null;

        var loadingEl = q('.runy-loading');
        var loadingHome = loadingEl ? loadingEl.parentNode : null;

        function restoreLoadingHome() {
            if (loadingEl && loadingHome && loadingEl.parentNode !== loadingHome) {
                loadingHome.appendChild(loadingEl);
            }
        }

        function initBotProtection() {
            function touch() {
                if (!firstInteractionTime) {
                    firstInteractionTime = Date.now();
                }
            }
            document.addEventListener('mousemove', touch, { passive: true });
            document.addEventListener('touchstart', touch, { passive: true });
            document.addEventListener('click', touch);
        }

        function isMobileDevice() {
            return (
                /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                window.matchMedia('(max-width: 768px)').matches ||
                'ontouchstart' in window
            );
        }

        function shuffleArray(array) {
            var shuffled = array.slice();
            for (var i = shuffled.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var t = shuffled[i];
                shuffled[i] = shuffled[j];
                shuffled[j] = t;
            }
            return shuffled;
        }

        function sendQuestionToWebhook(question, cardNumber) {
            isLoadingAnswer = true;
            var answer = getRunaDayText(cardNumber);
            setTimeout(function () {
                webhookResponse = answer;
                isLoadingAnswer = false;
            }, 150);
        }

        function waitForWebhookResponse(timeout) {
            return new Promise(function (resolve, reject) {
                if (webhookResponse !== null) {
                    resolve(webhookResponse);
                    return;
                }
                var timeoutId = setTimeout(function () {
                    clearInterval(checkIntervalId);
                    reject(new Error('Timeout'));
                }, timeout);
                var checkIntervalId = setInterval(function () {
                    if (webhookResponse !== null) {
                        clearTimeout(timeoutId);
                        clearInterval(checkIntervalId);
                        resolve(webhookResponse);
                    }
                }, 100);
            });
        }

        function createCardFan() {
            var fan = rootEl.querySelector('#runy-fan');
            var newFan = fan.cloneNode(false);
            fan.parentNode.replaceChild(newFan, fan);
            fan = newFan;

            var totalCards = 24;
            var screenWidth = window.innerWidth;
            var radius, totalAngle, slideDistance, flyDistance;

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

            var pluginUrl = runaTildaImagesUrl();
            var cardNumbers = [];
            for (var c = 1; c <= totalCards; c++) {
                cardNumbers.push(c);
            }
            var shuffledCards = shuffleArray(cardNumbers);

            function calculateArcPosition(index) {
                var startAngle = -(totalAngle / 2);
                var angle = startAngle + (totalAngle / (totalCards - 1)) * index;
                var angleRad = (angle * Math.PI) / 180;
                return {
                    x: Math.sin(angleRad) * radius,
                    y: -Math.cos(angleRad) * radius + radius,
                    angle: angle
                };
            }

            var canSelectCard = false;
            var touchHandled = false;

            function selectCard(cardElement) {
                if (!canSelectCard) return;

                selectedCardNumber = Math.floor(Math.random() * 24) + 1;
                canSelectCard = false;
                isLoadingAnswer = true;
                sendQuestionToWebhook(userQuestion, selectedCardNumber);

                var allCards = rootEl.querySelectorAll('.runy-card');
                cardElement.style.zIndex = '1000';
                cardElement.style.transition = 'transform 0.8s ease-out, opacity 0.8s ease-out';
                cardElement.querySelector('.runy-card-inner').style.transition = 'transform 0.2s ease-out';
                cardElement.querySelector('.runy-card-inner').style.transform = 'rotateY(80deg)';
                cardElement.style.transform =
                    'translate(0, -' + flyDistance + 'px) rotateZ(' + (Math.random() * 60 - 30) + 'deg) scale(1.2)';
                cardElement.style.opacity = '0';

                allCards.forEach(function (c, idx) {
                    if (c !== cardElement) {
                        setTimeout(function () {
                            c.style.transition = 'transform 0.6s ease-in, opacity 0.6s ease-in';
                            c.style.transform =
                                'translate(' +
                                (Math.random() * 200 - 100) +
                                'px, ' +
                                (slideDistance + 200) +
                                'px) rotate(' +
                                (Math.random() * 60 - 30) +
                                'deg)';
                            c.style.opacity = '0';
                        }, idx * 15);
                    }
                });

                setTimeout(function () {
                    fadeOut(q('.runy-wrapper'), 500);
                    setTimeout(function () {
                        showAnswerWithCard(webhookResponse, selectedCardNumber);
                    }, 300);
                }, 600);
            }

            for (var i = 0; i < totalCards; i++) {
                var cardNumber = shuffledCards[i];
                var pos = calculateArcPosition(i);

                var card = document.createElement('div');
                card.className = 'runy-card';
                card.setAttribute('tabindex', '0');
                card.setAttribute('role', 'button');
                card.setAttribute('aria-label', 'Карта ' + cardNumber);
                card.setAttribute('data-card-number', cardNumber);
                card.style.transform = 'translate(0, ' + slideDistance + 'px) rotate(0deg)';
                card.style.opacity = '0';

                var cardInner = document.createElement('div');
                cardInner.className = 'runy-card-inner';

                var backFace = document.createElement('div');
                backFace.className = 'runy-face runy-back';
                backFace.style.backgroundImage = 'url(' + pluginUrl + 'back.png)';
                backFace.style.backgroundColor = '#4a5568';

                var frontFace = document.createElement('div');
                frontFace.className = 'runy-face runy-front';
                frontFace.style.backgroundImage = 'url(' + pluginUrl + cardNumber + '.png)';
                frontFace.style.backgroundColor = '#764ba2';

                cardInner.appendChild(backFace);
                cardInner.appendChild(frontFace);
                card.appendChild(cardInner);
                fan.appendChild(card);

                (function (cardRef, x, y, angle, delay) {
                    setTimeout(function () {
                        cardRef.style.opacity = '1';
                        cardRef.style.transform = 'translate(' + x + 'px, ' + y + 'px) rotate(' + angle + 'deg)';
                    }, delay);
                })(card, pos.x, pos.y, pos.angle, 300 + i * 20);
            }

            fan.addEventListener('click', function (e) {
                var card = e.target.closest('.runy-card');
                if (!card || !canSelectCard || touchHandled) return;
                selectCard(card);
            });

            fan.addEventListener(
                'touchstart',
                function (e) {
                    var card = e.target.closest('.runy-card');
                    if (!card || !canSelectCard || touchHandled) return;
                    e.preventDefault();
                    e.stopPropagation();
                    touchHandled = true;
                    setTimeout(function () {
                        selectCard(card);
                        touchHandled = false;
                    }, 100);
                },
                { passive: false }
            );

            fan.addEventListener('keydown', function (e) {
                var card = e.target.closest('.runy-card');
                if (!card || !canSelectCard) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectCard(card);
                }
            });

            setTimeout(function () {
                canSelectCard = true;
            }, 300 + totalCards * 20 + 600);
        }

        function showAnswerWithCard(text, cardNumber) {
            var pluginUrl = runaTildaImagesUrl();
            var revealedWrapper = q('.runy-revealed-wrapper');
            revealedWrapper.style.display = 'flex';

            var revealedCard = rootEl.querySelector('#runy-revealed-card');
            revealedCard.style.backgroundImage = 'url(' + pluginUrl + cardNumber + '.png)';
            revealedCard.style.backgroundColor = '#764ba2';
            revealedCard.style.transform = 'translateY(-600px) scale(0.5) rotate(15deg)';
            revealedCard.style.opacity = '0';

            setTimeout(function () {
                revealedCard.classList.add('show');
            }, 100);

            setTimeout(function () {
                var revealText = q('#runy-reveal-text');
                var askAgain = q('#runy-ask-again');

                function showResult(html) {
                    revealText.innerHTML = html;
                    revealText.classList.add('show');
                    fadeIn(askAgain, 500, 'flex');
                }

                if (text && text !== null) {
                    showResult(text);
                } else if (webhookResponse !== null) {
                    showResult(webhookResponse);
                } else if (loadingEl) {
                    revealedWrapper.appendChild(loadingEl);
                    loadingEl.classList.remove('runy-invisible');
                    loadingEl.style.display = 'flex';

                    waitForWebhookResponse(10000)
                        .then(function (answer) {
                            fadeOut(loadingEl, 300, function () {
                                loadingEl.classList.add('runy-invisible');
                                restoreLoadingHome();
                            });
                            setTimeout(function () {
                                showResult(answer);
                            }, 400);
                        })
                        .catch(function () {
                            fadeOut(loadingEl, 300, function () {
                                loadingEl.classList.add('runy-invisible');
                                restoreLoadingHome();
                            });
                            setTimeout(function () {
                                showResult('Гадалка временно недоступна. Попробуй позже.');
                            }, 400);
                        });
                }
            }, 2000);
        }

        function startQuestion() {
            if (!canStart) return;
            canStart = false;
            fadeOut(q('#runy-getanswer'), 300, function () {
                var wrapper = q('.runy-wrapper');
                wrapper.style.display = 'flex';
                wrapper.style.opacity = '1';
                wrapper.classList.add('show');
                createCardFan();
            });
        }

        function hideAndReload(askAgainBtn) {
            fadeOut(askAgainBtn, 300);
            fadeOut(q('#runy-reveal-text'), 300);
            fadeOut(q('#runy-revealed-card'), 300, function () {
                var revealText = q('#runy-reveal-text');
                var revealedCard = q('#runy-revealed-card');
                revealText.classList.remove('show');
                revealedCard.classList.remove('show');
                q('.runy-revealed-wrapper').style.display = 'none';
                q('#runy-answer-block').style.display = 'none';

                revealedCard.style.transform = '';
                revealedCard.style.opacity = '';
                revealedCard.style.transition = '';
                revealedCard.style.backgroundImage = '';
                revealedCard.style.display = '';
                revealText.style.display = '';
                revealText.style.opacity = '';
                revealText.innerHTML = '';

                var wrapper = q('.runy-wrapper');
                wrapper.classList.remove('show');
                wrapper.style.display = 'none';
                wrapper.style.opacity = '0';
                q('.runy-choose-card-text').classList.remove('show', 'hide');
                q('#runy-fan').innerHTML = '';

                restoreLoadingHome();
                selectedCardNumber = null;
                userQuestion = '';
                webhookResponse = null;
                isLoadingAnswer = false;

                fadeIn(q('#runy-getanswer'), 300, 'flex');
                canStart = true;
            });
        }

        function reloadQuestion(askAgainBtn) {
            if (isMobileDevice()) {
                var revealedCard = rootEl.querySelector('#runy-revealed-card');
                var cardRect = revealedCard.getBoundingClientRect();
                var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                var cardCenter = cardRect.top + scrollTop - window.innerHeight / 2 + cardRect.height / 2;
                window.scrollTo({ top: cardCenter, behavior: 'smooth' });
                setTimeout(function () {
                    hideAndReload(askAgainBtn);
                }, 400);
            } else {
                hideAndReload(askAgainBtn);
            }
        }

        q('#runy-getanswer').addEventListener('click', startQuestion);
        q('#runy-ask-again').addEventListener('click', function () {
            reloadQuestion(this);
        });

        initBotProtection();
        q('#runy-getanswer').style.display = 'flex';
        canStart = true;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startRunaApp);
    } else {
        startRunaApp();
    }
})();
