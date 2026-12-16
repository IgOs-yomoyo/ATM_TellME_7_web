

// ========== ТРЕНАЖЁР ========== 

// ========== ОТКРЫТЬ МЕНЮ ТРЕНАЖЁРА
function openTrainingMenu() {
    // Проверка для режима тестирования
    // if (typeof checkTestAction === 'function') {
    //     if (!checkTestAction('toAppMainMenu')) return;
    // }
    // if (typeof isTestingMode !== 'undefined' && isTestingModeActive) {
    //     console.log('openTrainingMenu: тест активен. Шаг:', currentTestStepIndex, 'из', currentTestScenario?.steps?.length);
    //     // Если это последний шаг - показываем результаты
    //     if (currentTestScenario && currentTestStepIndex >= currentTestScenario.steps.length) {
    //         finishTest();
    //     } else {
    //         console.log('openTrainingMenu: тест активен, прерываем');
    //         isTestingModeActive = false;
    //         currentTestScenario = null;
    //         currentTestStepIndex = 0;
    //     }

    //     //Скрываем все экраны
    //     document.querySelectorAll('.atm-screen').forEach(s => s.style.display = 'none');

    //     //Показываем главное меню
    //     const trainerMenu = document.getElementById('trainerMenuScreen');
    //     if (trainerMenu) trainerMenu.style.display = 'block';

    //     return;
    // }
    // if (typeof isTestingMode !== 'undefined' && isTestingModeActive) {
    //     console.log('openTrainingMenu: тест активен, прерываем');

    //     // 👇 Всегда показываем результаты (если тест был активен)
    //     if (typeof finishTest === 'function') {
    //         finishTest();
    //     } else {
    //         isTestingModeActive = false;
    //         currentTestScenario = null;
    //         currentTestStepIndex = 0;
    //     }

    //     // Скрываем экраны и показываем меню
    //     document.querySelectorAll('.atm-screen').forEach(s => s.style.display = 'none');
    //     const trainerMenu = document.getElementById('trainerMenuScreen');
    //     if (trainerMenu) trainerMenu.style.display = 'block';
    //     return;
    // }

    if (typeof isTestingModeActive !== 'undefined' && isTestingModeActive) {
        // 👇 Если тест завершён (шаг 33) — показываем результаты
        if (currentTestScenario && currentTestStepIndex >= currentTestScenario.steps.length) {
            console.log('openTrainingMenu: тест завершён, показываем результаты');
            finishTest();
            return; // НЕ показываем меню — его покажет кнопка в модалке
        }

        // 👇 Если тест НЕ завершён — просто прерываем
        console.log('openTrainingMenu: тест прерван');
        isTestingModeActive = false;
        currentTestScenario = null;
        currentTestStepIndex = 0;

        // Скрываем экраны и показываем меню
        document.querySelectorAll('.atm-screen').forEach(s => s.style.display = 'none');
        const trainerMenu = document.getElementById('trainerMenuScreen');
        if (trainerMenu) trainerMenu.style.display = 'block';
        return;
    }

    //Проверка для режима обучения
    if (isTrainingMode) {
        completeTrainingStep('toAppMainMenu');
    }

    //Скрываем панель закладок
    const tooltip = document.getElementById('trainingTooltip');
    if (tooltip) tooltip.style.display = 'none';

    //Сбрасываем режим обучения
    isTrainingMode = false;
    isTestingMode = false;
    currentStepIndex = 0;
    const modeCheckbox = document.getElementById('modeCheckbox');
    if (modeCheckbox) modeCheckbox.checked = false;
    window.pendingModeSwitch = null;

    //Убираем подсветку кнопок
    document.querySelectorAll('.step-number').forEach(el => el.remove());
    document.querySelectorAll('.training-highlight').forEach(el => {
        el.classList.remove('training-highlight');
    });

    //Скрываем все экраны
    document.querySelectorAll('.atm-screen').forEach(screen => {
        screen.style.display = 'none';
    });

    //Скрываем виртуальную клавиатуру
    const keypad = document.getElementById('globalKeypad');
    if (keypad) {
        keypad.style.setProperty('display', 'none', 'important');
        console.log('openTrainingMenu: клавиатура скрыта');
    }

    // Показываем меню тренажёра
    const trainerMenu = document.getElementById('trainerMenuScreen');
    if (trainerMenu) trainerMenu.style.display = 'block';
    document.querySelector('.training-main-menu-btn').style.display = 'none';
}

function backToATMService() {
    const trainerMenu = document.getElementById('trainerMenuScreen');
    if (trainerMenu) trainerMenu.style.display = 'none';
    document.querySelector('.training-main-menu-btn').style.display = 'block';

    if (typeof showClientScreen === 'function') {
        showClientScreen();
    }

    //Показываем виртуальную клавиатуру
    const keypad = document.getElementById('globalKeypad');
    if (keypad) {
        const isLandscape = window.innerWidth > window.innerHeight;
        const isMobile = window.innerWidth <= 1024;

        if (isMobile && isLandscape) {
            keypad.style.setProperty('display', 'grid', 'important');
            console.log('Обычный режим: виртуальная клавиатура включена');
        } else {
            keypad.style.setProperty('display', 'none', 'important');
            console.log('Обычный режим, десктоп или портрет: клавиатура скрыта');
        }
    }
}
// const keypad = document.getElementById('globalKeypad');
// if (keypad && !document.documentElement.classList.contains('android-app')) {
//     const isLandscape = window.innerWidth > window.innerHeight;
//     const isMobile = window.innerWidth <= 1024;

//     if (isMobile && isLandscape) {
//         keypad.style.setProperty('display', 'grid', 'important');
//         console.log('Обычный режим: виртуальная клавиатура включена');
//     } else {
//         keypad.style.setProperty('display', 'none', 'important');
//         console.log('Обычный режим, десктоп или портрет на мобильном: клавиатура скрыта');
//     }
// }
// }

// ========== РЕЖИМ ОБУЧЕНИЯ

let trainingSteps = [];
let currentStepIndex = 0;
let isTrainingMode = false;
let isTestingMode = false;

// Шаги обучения (порядок действий)
function initTrainingSteps() {
    const dayStatus = isDayOpened() ? 'открыт' : 'закрыт';
    const instructionText = isDayOpened()
        ? 'Далее необходимо подтвердить закрытие операционного дня'
        : 'Если операционный день банкомата был закрыт ранее, то программа переведёт вас на экран повторного закрытия операционного дня. Нажмите кнопку "Закрыть день повторно"'

    const shortInstructionText = isDayOpened()
        ? 'ПОДТВЕРДИТЬ'
        : 'ЗАКРЫТЬ ДЕНЬ ПОВТОРНО';

    trainingSteps = [
        {
            id: 1,
            instruction: 'Нажмите пять раз на логотип OZON',
            shortInstruction: 'Нажмите пять раз на логотип OZON',
            targetSelector: '.otp-logo-wrapper',
            action: 'logoClick',
            targetScreen: 'welcomeScreen'
        },
        {
            id: 2,
            instruction: 'Введите шестизначный код инкассатора',
            shortInstruction: 'Введите код инкассатора',
            targetSelector: '.otp-input, .otp-submit-btn', //[onclick="submitOTP()]
            action: 'enterOTP',
            targetScreen: 'inputOTPCodeScreen',
            needsKeyboard: true
        },
        {
            id: 3,
            instruction: `На экране "Меню инкассации" нажмите кнопку "Получить баланс". После этого, на экране, вы должны увидеть чек "Баланс банкомата", 
            и кнопка "Получить баланс" должна стать неактивной. Если этого не произошло - команда не выполнена! Нажмите кнопку "Получить баланс" ещё раз.`,
            shortInstruction: 'ПОЛУЧИТЬ БАЛАНС',
            targetSelector: '[onclick="getBalance()"]',
            action: 'showBalanceReceipt',
            targetScreen: 'mainScreen'
        },
        {
            id: 4,
            instruction: 'Кнопка "Меню инкассации" вернёт вас в предыдущее меню',
            shortInstruction: 'МЕНЮ ИНКАССАЦИИ',
            targetSelector: '[onclick="closeBalanceReceipt()"]',
            action: 'closeBalanceReceipt',
            targetScreen: 'balanceReceiptScreen'
        },
        {
            id: 5,
            instruction: `На экране "Меню инкассации" нажмите кнопку "Провести инкассацию". После этого на экране должна появиться кнопка ПРОДОЛЖИТЬ`,
            shortInstruction: 'ПРОВЕСТИ ИНКАССАЦИЮ',
            targetSelector: '[onclick="performCollection()"]',
            action: 'performCollection',
            targetScreen: 'mainScreen'
        },
        {
            id: 6,
            instruction: `Если вы видите экран "Можно проводить инкассацию", это означает, что операция "Провести инкассацию" выполнена успешно.
             Нажмите кнопку ПРОДОЛЖИТЬ`,
            shortInstruction: 'ПРОДОЛЖИТЬ',
            targetSelector: '.collection-continue-btn',
            action: 'continueCollection',
            targetScreen: 'collectionCompleteScreen'
        },
        {
            id: 7,
            instruction: `Далее нужно открыть верхний кабинет банкомата, проверить наличие задержанных карт клиентов, 
             перевести переключатель режимов работы банкомата normal/supervisor в положение supervisor, то есть, в режим оператора.`,
            shortInstruction: 'Переключатель в положение SUPERVISOR',
            targetSelector: '.mode-toggle-container',
            action: 'switchToSupervisor',
            targetScreen: 'outOfServiceScreen'
        },
        {
            id: 8,
            instruction: 'Введите код пользователя 100 и нажмите кнопку "Ввод"',
            shortInstruction: 'Код пользователя 100 + ВВОД',
            targetSelector: '#loginInput, .enter-btn', //#authScreen .info-input
            action: 'loginInput',
            targetScreen: 'authScreen',
            needsKeyboard: true
        },
        {
            id: 9,
            instruction: 'Введите пароль 111111 и нажмите кнопку "Ввод"',
            shortInstruction: 'Пароль 111111 + ВВОД',
            targetSelector: '#passwordInput, .enter-btn',
            action: 'passwordInput',
            targetScreen: 'authScreen',
            needsKeyboard: true
        },
        {
            id: 10,
            instruction: 'На основном экране оператора нажмите "Открытие/закрытие операционного дня"',
            shortInstruction: 'ОТКРЫТИЕ/ЗАКРЫТИЕ ОПЕРАЦИОННОГО ДНЯ',
            targetSelector: '.supervisor-openclose', //[onclick="openCloseDay()"]
            action: 'openCloseDay',
            targetScreen: 'supervisorScreen'
        },
        {
            id: 11,
            instruction: 'В меню "Открытие/закрытие операционного дня" нужно выбрать кнопку "Дополнительные операции"',
            shortInstruction: 'ДОПОЛНИТЕЛЬНЫЕ ОПЕРАЦИИ',
            targetSelector: '[onclick="additionalOperations()"]', //[onclick="additionalOperations()"], .opencloseday-extraoperation'
            action: 'additionalOperations',
            targetScreen: 'opencloseday'
        },
        {
            id: 12,
            instruction: `В меню "Дополнительные операции" нужно выбрать опцию "Сброс счётчика задержанных карт".`,
            shortInstruction: 'СБРОС СЧЁТЧИКА ЗАДЕРЖАННЫХ КАРТ',
            targetSelector: '#resetHeldOption',
            action: 'resetHeldOption',
            targetScreen: 'additionalOperations'
        },
        {
            id: 13,
            instruction: 'Нажмите кнопку "ВЫБРАТЬ", чтобы подтвердить',
            shortInstruction: 'ВЫБРАТЬ',
            targetSelector: '[onclick="selectBtn()"]', //[onclick="takeHeldCardReceipt()"] [onclick="selectBtn()"] #reset-select-btn
            action: 'resetHeldCardCounter', //backToOpenCloseDayMenu
            targetScreen: 'additionalOperations'
        },
        {
            id: 14,
            instruction: `Нажмите кнопку "ВОЗВРАТ" для возврата в предыдущее меню`,
            shortInstruction: 'ВОЗВРАТ',
            targetSelector: '.additional-backtoopenclosedaymenu',
            action: 'backToOpenCloseDayMenu',
            targetScreen: 'additionalOperations'

        },
        {
            id: 15,
            instruction: 'В меню "Открытие/закрытие операционного дня" нажмите кнопку "Ресайклер"',
            shortInstruction: 'РЕСАЙКЛЕР',
            targetSelector: '.opencloseday-recycler', //[onclick="backToOpenCloseDay()"]
            action: 'recycler',
            targetScreen: 'opencloseday'
        },
        {
            id: 16,
            instruction: 'В следующем меню, "Операционный день ресайклера", нажимаем кнопку "Закрытие операционного дня"',
            shortInstruction: 'ЗАКРЫТИЕ ОПЕРАЦИОННОГО ДНЯ',
            targetSelector: '.recyclerday-closeday',
            action: 'closeRecyclerDay', //closeRecyclerDay  showCloseDayScreen
            targetScreen: 'recyclerday'
        },
        {
            id: 17,
            instruction: instructionText,
            shortInstruction: shortInstructionText,
            targetSelector: isDayOpened() ? '.confirmCloseDay' : '.confirmCloseDayAgain', // [onclick="confirmCloseDay()"] .confirmCloseDay
            action: isDayOpened() ? 'confirmCloseDay' : 'confirmCloseDayAgain', //showCloseRecyclerDayAgainScreen
            targetScreen: isDayOpened() ? 'closeDayConfirmScreen' : 'closeRecyclerDayAgain'
        },
        {
            id: 18,
            instruction: 'Теперь нам нужно открыть сейф банкомата.',
            shortInstruction: 'Откройте сейф',
            targetSelector: '.openSafeDoor',
            action: 'openSafeDoor',
            targetScreen: 'cassettesReplacmentScreen'
        },
        {
            id: 19,
            instruction: 'Замените кассеты',
            shortInstruction: 'Замените кассеты',
            targetSelector: '.replaceCassettes',
            action: 'replaceCassettes',
            targetScreen: 'cassettesReplacmentScreen'
        },
        {
            id: 20,
            instruction: 'Закройте дверь сейфа',
            shortInstruction: 'Закройте сейф',
            targetSelector: '.closeSafeDoor',
            action: 'closeSafeDoor',
            targetScreen: 'cassettesReplacmentScreen'
        },
        {
            id: 21,
            instruction: 'После замены кассет открываем новый операционный цикл',
            shortInstruction: 'ОТКРЫТИЕ ОПЕРАЦИОННОГО ДНЯ',
            targetSelector: '.recyclerday-openday',
            action: 'openDay',
            targetScreen: 'recyclerday'
        },
        {
            id: 22,
            instruction: 'Сначала запустится тестирование модуля рециркуляции',
            shortInstruction: 'Модуль тестируется',
            targetSelector: 'null',
            action: null,
            targetScreen: 'testingScreen',
            autoAdvance: true
        },
        {
            id: 23,
            instruction: 'Ознакомьтесь с заявкой на загрузку кассет. Запомните количество банкнот для каждой кассеты.',
            shortInstruction: 'Изучите заявку',
            targetSelector: '.order-continue-btn',
            action: 'viewCassetteOrder',
            targetScreen: 'cassetteOrderScreen',
            autoAdvance: false // Ждём нажатия кнопки "Продолжить"
        },
        {
            id: 24,
            instruction: 'Введите количество банкнот, загруженных в кассету №1 (номинал 100 рублей) и нажмите кнопку ВВОД',
            shortInstruction: 'Введите количество банкнот в кассете 1',
            targetSelector: '#LoadInput_1, .enter-btn',
            action: 'enterNoOfNotes_1',
            targetScreen: 'replenishcassette_1',
            needsKeyboard: true
        },
        {
            id: 25,
            instruction: 'Введите количество банкнот, загруженных в кассету №2 (номинал 500 рублей) и нажмите кнопку ВВОД',
            shortInstruction: 'Введите количество банкнот в кассете 2',
            targetSelector: '#LoadInput_2, .enter-btn',
            action: 'enterNoOfNotes_2',
            targetScreen: 'replenishcassette_2',
            needsKeyboard: true
        },
        {
            id: 26,
            instruction: 'Введите количество банкнот, загруженных в кассету №3 (номинал 1000 рублей) и нажмите кнопку ВВОД',
            shortInstruction: 'Введите количество банкнот в кассете 3',
            targetSelector: '#LoadInput_3, .enter-btn',
            action: 'enterNoOfNotes_3',
            targetScreen: 'replenishcassette_3',
            needsKeyboard: true
        },
        {
            id: 27,
            instruction: 'Введите количество банкнот, загруженных в кассету №4 (номинал 5000 рублей) и нажмите кнопку ВВОД',
            shortInstruction: 'Введите количество банкнот в кассете 4',
            targetSelector: '#LoadInput_4, .enter-btn',
            action: 'enterNoOfNotes_4',
            targetScreen: 'replenishcassette_4',
            needsKeyboard: true
        },
        {

            id: 28,
            instruction: 'После ввода количества банкнот в кассетах снова запустится тест модуля рециркуляции',
            shortInstruction: 'Модуль тестируется',
            targetSelector: 'null',
            action: null,
            targetScreen: 'testingScreen',
            autoAdvance: true
        },
        {
            id: 29,
            instruction: 'Банкомат протестирует модуль рециркуляции банкнот и вернётся в меню "Операционный день ресайклера"',
            shortInstruction: 'Возврат в меню',
            targetSelector: 'null',
            action: null,
            targetScreen: 'testingScreen',
            autoAdvance: true
        },
        {
            id: 30,
            instruction: `Теперь нужно перевести банкомат в режим обслуживания клиентов. 
            Для этого откройте верхний кабинет банкомата и переведите переключатель режимов в положение normal.
            Затем, на экране, нажмите кнопку "В режим обслуживания клиентов".`,
            shortInstruction: 'Переключатель в NORMAL и В РЕЖИМ ОБСЛУЖИВАНИЯ КЛИЕНТОВ',
            targetSelector: '.recyclerday-backtonormal, .mode-toggle-container',
            action: 'backToNormalMode',
            targetScreen: 'recyclerday'
        },
        {
            id: 31,
            instruction: 'Банкомат ещё раз протестирует модуль рециркуляции и перейдёт в режим обслуживания клиентов',
            shortInstruction: 'Модуль тестируется',
            targetSelector: 'null',
            action: null,
            targetScreen: 'testingScreen',
            autoAdvance: true
        },
        {
            id: 32,
            instruction: `После того, как банкомат вышел в режим обслуживания клиентов, нам ещё раз нужно авторизоваться на процессинге. Для этого 5 раз нажмите на 
            логотип OZON в левом верхнем углу.`,
            shortInstruction: '5 раз на логотип OZON',
            targetSelector: '.otp-logo-wrapper',
            action: 'logoClick',
            targetScreen: 'welcomeScreen'
        },
        {
            id: 33,
            instruction: `Введите шестизначный код инкассатора из заявки в МАИС`,
            shortInstruction: 'Код инкассатора',
            targetSelector: '.otp-input, .otp-submit-btn',
            action: 'enterOTP',
            targetScreen: 'inputOTPCodeScreen',
            needsKeyboard: true
        },
        {
            id: 34,
            instruction: `На экране "МЕНЮ ИНКАССАЦИИ" нажмите кнопку "ПОЛУЧИТЬ БАЛАНС"`,
            shortInstruction: 'ПОЛУЧИТЬ БАЛАНС',
            targetSelector: '[onclick="getBalance()"]',
            action: 'showBalanceReceipt',
            targetScreen: 'mainScreen'
        },
        {
            id: 35,
            instruction: `На экране вы увидите виртуальный чек "Баланс банкомата". Необходимо внимательно проверить номиналы банкнот в кассетах, количество банкнот,
            загруженное в каждую из кассет и общую сумму, загруженную в устройство и сравнить с данными в заявке в МАИС. 
            Если данные на экране и в заявке сходятся, нажмите кнопку "ВЫХОД".`,
            shortInstruction: 'Проверить чек, затем нажать ВЫХОД',
            targetSelector: '.exit-top-right', //[onclick="closeBalanceReceipt()"]
            action: 'exitButton',  //closeBalanceReceipt
            targetScreen: 'balanceReceiptScreen'
        },
        {
            id: 36,
            instruction: `После того, как банкомат перешёл в режим обслуживания клиентов, нужно проверить состояние его устройств. 
            Для этого нажмите последовательно клавиши 4 - 5 - 6. Пиктограммы на экране показывают состояние отдельных модулей банкомата.
             Убедитесь, что все иконки на экране с зелёными галочками. В первую очередь нас интересует состояние диспенсера, модуля приёма, картридера и системы NDC.`,
            shortInstruction: 'Нажимаем 4-5-6',
            targetSelector: null,
            action: 'diagnosticComplete',
            targetScreen: null,
            needsKeyboard: true
        },
        {
            id: 37,
            instruction: `На этом обслуживание банкомата банка Озон завершено. Для продолжения нажмите кнопку "В ГЛАВНОЕ МЕНЮ".`,
            shortInstruction: 'Обслуживание завершено. В ГЛАВНОЕ МЕНЮ',
            targetSelector: '.training-main-menu-btn',
            action: 'toAppMainMenu',
            targetScreen: 'welcomeScreen'
        }
    ];
}

function startTraining(mode = 'learning') {
    // Генерируем заявку
    if (typeof getRandomCassetteLoads === 'function') {
        window.testCassetteLoads = getRandomCassetteLoads();
        console.log('Обучение: заявка сгенерирована', window.testCassetteLoads);
    }
    // document.body.classList.add('training-mode'); // Похоже, это лишнее. 
    isTrainingMode = true;
    isTestingMode = mode === 'testing';
    currentStepIndex = 0;
    initTrainingSteps();

    // Скрываем меню тренажёра
    const trainerMenu = document.getElementById('trainerMenuScreen');
    if (trainerMenu) trainerMenu.style.display = 'none';
    document.querySelector('.training-main-menu-btn').style.display = 'block';

    // Принудительно показываем welcomeScreen
    // Скрываем все экраны
    document.querySelectorAll('.atm-screen').forEach(screen => {
        screen.style.display = 'none';
    });

    const welcomeScreen = document.getElementById('welcomeScreen');
    if (welcomeScreen) {
        welcomeScreen.style.display = 'block';
        console.log('welcomeScreen принудительно запущен');
    }

    // На всякий случай скрываем outOfService
    const outOfServiceScreen = document.getElementById('outOfServiceScreen');
    if (outOfServiceScreen) outOfServiceScreen.style.display = 'none';

    // Показываем первый шаг с задержкой
    setTimeout(() => {
        showTrainingStep(currentStepIndex);
    }, 300);

    if (typeof updateDiagnosticButtonsVisibility === 'function') {
        setTimeout(updateDiagnosticButtonsVisibility, 300);
    }

    saveTrainingState();
}

function updateTooltipInstruction(step) {
    console.log('updateTooltipInstruction вызвана, шаг:', step ? step.id : 'null');
    if (!step) return;


    const switchWidth = document.querySelector('.mode-toggle-container')?.offsetWidth || 0;
    // const viewportWidth = window.visualViewport?.width || window.innerWidth;
    // const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const isCompact = viewportWidth < 1200 + switchWidth + 56 || viewportHeight < 840;

    const tooltipInstruction = document.getElementById('tooltipText');
    const tooltipShort = document.getElementById('tooltipShort');

    if (tooltipInstruction) {
        // tooltipInstruction.style.display = isCompact ? 'none' : 'block';
        tooltipInstruction.style.setProperty('display', isCompact ? 'none' : 'block', 'important')
        tooltipInstruction.textContent = step.instruction;
    }
    if (tooltipShort) {
        // tooltipShort.style.display = isCompact ? 'block' : 'none';
        tooltipShort.style.setProperty('display', isCompact ? 'block' : 'none', 'important');
        tooltipShort.textContent = step.shortInstruction || step.instruction;
    }
}

function showTrainingStep(index) {
    console.log('showTrainingStep вызван, индекс:', index);
    console.log('Всего шагов в массиве:', trainingSteps.length);

    saveTrainingState();

    if (index >= trainingSteps.length) {
        console.log('Индекс (' + index + ') >= длины массива (' + trainingSteps.length + ')');
        console.log('Все шаги выполнены! Обучение завершено!');
        finishTraining();
        return;
    }

    const step = trainingSteps[index];
    console.log('Текущий шаг:', step);
    console.log('targetScreen:', step.targetScreen);
    console.log('targetSelector:', step.targetSelector);
    console.log('action:', step.action);


    //Управление клавиатурой
    const keypad = document.getElementById('globalKeypad');
    if (keypad) {
        // В обычном режиме клавиатура всегда
        // В обучении - только на определённых шагах
        const isTraining = typeof isTrainingMode !== 'undefined' && isTrainingMode;
        const needsKeypad = isTraining ? step.needsKeyboard === true : true;

        // В портретной ориентации клавиатура не нужна, используем системную клавиатуру
        const isPortrait = window.innerHeight > window.innerWidth;
        const isMobile = window.innerWidth <= 1024;
        const hideForPortrait = isMobile && isPortrait;

        //Добавляем проверку на десктоп
        const isDasktop = !isMobile;

        if (isDasktop) {
            //Скрываем виртуальную клавиатуру
            keypad.style.setProperty('display', 'none', 'important');
            console.log('Десктоп: виртуальная клавиатура скрыта');
        } else if (needsKeypad && !hideForPortrait) {
            //На мобильном в ландшафте
            keypad.style.setProperty('display', 'grid', 'important');
            console.log('Клавиатура показана');
        } else {
            //На мобильном в портрете
            keypad.style.setProperty('display', 'none', 'important');
            console.log(hideForPortrait ? 'На этом шаге клавиатура скрыта, используем системную.' : 'Клавиатура скрыта.');
        }

        // if (needsKeypad && !hideForPortrait) {
        //     keypad.style.setProperty('display', 'grid', 'important');
        //     console.log('Клавиатура показана');
        // } else {
        //     keypad.style.setProperty('display', 'none', 'important');
        //     console.log(hideForPortrait ? 'На этом шаге клавиатура скрыта, используем системную.' : 'Клавиатура скрыта.');
        // }

        if (typeof updateDiagnosticButtonsVisibility === 'function') {
            setTimeout(updateDiagnosticButtonsVisibility, 50);
        }
    }

    // Обновляем счётчик шагов
    const stepSpan = document.getElementById('tooltipStep');
    const totalSpan = document.getElementById('tooltipStep');

    if (stepSpan) {
        stepSpan.textContent = index + 1;
    }
    if (totalSpan) {
        totalSpan.textContent = trainingSteps.length;
    }
    if (totalSpan) {
        totalSpan.textContent = trainingSteps.length;
    }
    // Проверяем, что мы на нужном экране
    // Если в шаге указан целевой экран, показываем его
    //Переписываем эту функцию, чтобы, если экран уже показан, то он не обновлялся. 
    if (step.targetScreen) {
        const targetScreen = document.getElementById(step.targetScreen);
        if (targetScreen && getComputedStyle(targetScreen).display === 'none') {
            console.log('Показываем экран:', step.targetScreen);
            document.querySelectorAll('.atm-screen').forEach(screen => {
                screen.style.display = 'none';
            });
            targetScreen.style.display = 'block';
            console.log('Показан экран:', targetScreen.style.display);
        } else if (targetScreen) {
            console.log('Экран уже показан, пропускаем переключение:', step.targetScreen);
        } else {
            console.warn('Нет targetScreen в шаге!');
        }
    }

    // 👇 НОВЫЙ БЛОК
    if (step.action === 'viewCassetteOrder') {
        console.log('🔥 Вызываем showCassetteOrderScreen для шага 23');
        if (typeof showCassetteOrderScreen === 'function') {
            showCassetteOrderScreen();
        }
    }

    // Обновляем панель подсказок
    const tooltip = document.getElementById('trainingTooltip');
    if (!tooltip) {
        console.error('Панель подсказок не найдена');
        return;
    }

    if (isTestingMode) {
        tooltip.style.display = 'none';
        document.querySelectorAll('.step-number').forEach(el => el.remove());
        document.querySelectorAll('.training-highlight').forEach(el => el.classList.remove('training-highlight'));
        if (step.autoAdvance) {
            setTimeout(() => completeTrainingStep('autoAdvance'), 3000);
        }
        return;
    }

    // Обновляем панель
    document.getElementById('tooltipStep').textContent = step.id;
    document.getElementById('tooltipTotal').textContent = trainingSteps.length;
    updateTooltipInstruction(step);

    // Обновляем прогресс
    const progress = ((index + 1) / trainingSteps.length) * 100;
    document.getElementById('tooltipProgressBar').style.width = progress + '%';

    // tooltip.style.display = 'block';
    tooltip.style.setProperty('display', 'block', 'important');
    requestAnimationFrame(keepTooltipInViewport);
    console.log('Показана панель подсказок');

    //==== УБИРАЕМ ПОДСТВЕТКУ И НОМЕР КНОПКИ ======
    // Убираем подсветку с предыдущей кнопки
    document.querySelectorAll('.training-highlight').forEach(el => {
        el.classList.remove('training-highlight');
    });


    //Подсвечиваем целевые элементы (поддержка нескольких селекторов)
    if (step.targetSelector) {
        const selectors = step.targetSelector.split(',').map(s => s.trim());

        selectors.forEach((selector, idx) => {
            //Сначала ищем внутри текущего блока
            let target = null;
            if (step.targetScreen) {
                target = document.querySelector(`#${step.targetScreen} ${selector}`);
            }
            //Если элемента нет. то ищем глобально
            if (!target) {
                target = document.querySelector(selector);
            }

            // const target = document.querySelector(`#${step.targetScreen} ${selector}`);
            if (target) {
                target.classList.add('training-highlight');
                console.log(`Элемент найден по селектору: "${selector}"`);

                //Номер добавляем только на второй элемент (кнопку) или на единственный элемент, если селектор один
                if (selectors.length === 1 || idx === 1) {
                    //Удаляем старый номер
                    const oldLabel = target.querySelector('.step-number');
                    if (oldLabel) oldLabel.remove();


                    //Создаём номер
                    const label = document.createElement('span');
                    label.className = 'step-number';
                    label.textContent = step.id;
                    label.style.cssText = `
                        position: absolute;
                        top: -10px;
                        left: -10px;
                        background: #ff9800;
                        color: white;
                        border-radius: 50%;
                        width: 28px;
                        height: 28px;
                        font-size: 14px;
                        font-weight: bold;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 100;
                        pointer-events: none;
                    `;

                    if (window.getComputedStyle(target).position === 'static') {
                        target.style.position = 'relative';
                    }

                    target.appendChild(label);
                    console.log(`Номер ${step.id} добавлен на "${selector}"`);
                }
            } else {
                console.warn(`Элемент не найден по селектору: "${selector}"`);
            }
        });

        //Если шаг с autoAdvance - переходим на следующий шаг через 3 секунды
        if (step.autoAdvance) {
            console.log(`Шаг ${step.id} автоматический. Переход на следущий шаг через 3 секунды.`);
            setTimeout(() => {
                completeTrainingStep('autoAdvance');
            }, 3000);
        }
    }
}


function completeTrainingStep(action) {

    console.log('=== completeTrainingStep вызвана ===');
    console.log('action:', action);
    console.log('isTrainingMode:', isTrainingMode);
    console.log('currentStepIndex:', currentStepIndex);
    console.log('Текущий шаг:', trainingSteps[currentStepIndex]);

    if (!isTrainingMode) return;

    // Проверяем, совпадает ли действие с ожидаемым
    const step = trainingSteps[currentStepIndex];
    if (!step) {
        console.log('Шаг не найден по индексу', currentStepIndex);
    }

    console.log('Ожидаемое действие:', step.action);
    console.log('Полученное действие:', action);

    if (step && step.action === action) {
        console.log('✅ Действие совпадает, переходим к следующему шагу');

        if (step.targetSelector) {
            document.querySelectorAll(step.targetSelector).forEach(currentTarget => {
                const label = currentTarget.querySelector('.step-number');
                if (label) label.remove();
                currentTarget.classList.remove('training-highlight');
            });
        }
        currentStepIndex++;
        console.log('Новый currentStepIndex:', currentStepIndex);

        if (currentStepIndex >= trainingSteps.length) {
            console.log('Шаги закончились, завершаем обучение');
            finishTraining();
            return;
        }
        showTrainingStep(currentStepIndex);
    } else {
        console.log('Действие не совпадает');
    }

    //Если autoAdvance - переходим на следующий шаг
    if (action === 'autoAdvance') {
        currentStepIndex++;
        if (currentStepIndex >= trainingSteps.length) {
            finishTraining();
            return;
        }
        showTrainingStep(currentStepIndex);
        return;
    }
}

function skipTrainingStep() {
    if (!isTrainingMode) return;

    const step = trainingSteps[currentStepIndex];
    if (step && step.targetSelector) {
        document.querySelectorAll(step.targetSelector).forEach(currentTarget => {
            const label = currentTarget.querySelector('.step-number');
            if (label) label.remove();
            currentTarget.classList.remove('training-highlight');
        });
    }
    currentStepIndex++;
    showTrainingStep(currentStepIndex);
}

function finishTraining() {
    // document.body.classList.add('training-mode'); // Похоже, лишнее. 
    isTrainingMode = false;
    isTestingMode = false;
    currentStepIndex = 0;

    // === УБИРАЕМ ВСЕ НОМЕРА ===
    document.querySelectorAll('.step-number').forEach(el => el.remove());
    document.querySelectorAll('.training-highlight').forEach(el => {
        el.classList.remove('training-highlight');
    });

    const tooltip = document.getElementById('trainingTooltip');
    if (tooltip) tooltip.style.display = 'none';

    // openTrainingMenu();
    //backToWelcomeScreen();
    showClientScreen();

    if (typeof updateDiagnosticButtonsVisibility === 'function') {
        setTimeout(updateDiagnosticButtonsVisibility, 200);
    }

    sessionStorage.removeItem('tellme7_training_state');
}
// document.querySelectorAll('.atm-screen').forEach(screen => {
//     screen.style.display = 'none';
// });
// const welcomeScreen = document.getElementById('welcomeScreen');
// if (welcomeScreen) {
//     welcomeScreen.style.display = 'block';
//     console.log ('Показан экран welcomeScreen');
// } 
// }

function startDragTouch() {
    console.log('startDragTouch вызвана (заглушка)');
}

// ========== ПЕРЕТАСКИВАНИЕ ПАНЕЛИ ПОДСКАЗОК ==========
let isDragging = false;
let dragOffsetX = 0;
let dragOffsetY = 0;
let tooltipElement = null;

let tooltipDragInitialized = false;

function initTooltipDrag() {
    tooltipElement = document.getElementById('trainingTooltip');
    if (!tooltipElement) return;

    //Всегда перемещаем tooltip в body - чтобы position: fixed работала от окна
    if (tooltipElement.parentElement !== document.body) {
        document.body.appendChild(tooltipElement);
        console.log('initTooltipDrag: tooltip перемещён в body');
    }

    const isPortrait = window.innerHeight > window.innerWidth;
    const isMobile = window.innerWidth <= 1024;

    if (isMobile && isPortrait) {
        console.log('Портрет: drag отключён, tooltip в body');

        tooltipElement.removeAttribute('style');
        tooltipElement.style.display = 'none';
        tooltipDragInitialized = false;

        return;
    }

    //Защита от повторного навешивания обработчиков
    if (tooltipDragInitialized) return;
    tooltipDragInitialized = true;

    // function syncTooltipParent() {
    //     const parent = document.documentElement.classList.contains('android-app') || window.innerWidth > 1024
    //         ? document.body : document.querySelector('.atm-container');
    //     if (tooltipElement.parentElement === parent) return;
    //     parent.appendChild(tooltipElement);
    //     tooltipElement.style.left = '30px';
    //     tooltipElement.style.bottom = '180px';
    //     tooltipElement.style.top = 'auto';
    //     tooltipElement.style.right = 'auto';
    // }

    // syncTooltipParent();
    window.addEventListener('resize', () => {
        // syncTooltipParent();
        if (isTrainingMode && !isTestingMode) updateTooltipInstruction(trainingSteps[currentStepIndex]);
        requestAnimationFrame(keepTooltipInViewport);
    });
    // window.visualViewport?.addEventListener('resize', keepTooltipInViewport); // Заменил на код ниже. 
    window.visualViewport?.addEventListener('resize', () => {
        keepTooltipInViewport();
        if (isTrainingMode && !isTestingMode && trainingSteps[currentStepIndex]) {
            clearTimeout(window._tooltipRecalcTimer);
            window._tooltipRecalcTimer = setTimeout(() => {
                updateTooltipInstruction(trainingSteps[currentStepIndex]);
            }, 150);
        }
    });

    //=== Привязвываем курсор к окну ===
    tooltipElement.style.position = 'fixed';
    tooltipElement.style.left = '30px';
    tooltipElement.style.bottom = '180px';
    tooltipElement.style.top = 'auto';
    tooltipElement.style.right = 'auto';
    tooltipElement.style.transform = 'none';

    // События для мыши
    tooltipElement.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', stopDrag);

    // События для touch-устройств
    tooltipElement.addEventListener('touchstart', startDragTouch, { passive: false });
    document.addEventListener('touchmove', onDragTouch, { passive: false });
    document.addEventListener('touchend', stopDragTouch, { passive: false });
}

function startDrag(e) {
    if (e.target.closest('.training-tooltip-skip')) return; //Не перетаскивать по кнопке
    isDragging = true;
    const rect = tooltipElement.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;

    console.log('startDrag:', {
        clientX: e.clientX,
        clientY: e.clientY,
        rectLeft: rect.left,
        rectTop: rect.top,
        offsetX: dragOffsetX,
        offsetY: dragOffsetY
    });



    tooltipElement.classList.add('dragging');
    tooltipElement.style.transition = 'none';
    e.preventDefault();
}

function onDrag(e) {
    if (!isDragging) return;
    let x = e.clientX - dragOffsetX;
    let y = e.clientY - dragOffsetY;

    console.log('onDrag:', {
        clientX: e.clientX,
        clientY: e.clientY,
        x: x,
        y: y
    });

    const rect = tooltipElement.getBoundingClientRect();
    const panelWidth = rect.width;
    const panelHeight = rect.height;


    const minX = 20;
    const minY = 20;
    const maxX = Math.max(minX, window.innerWidth - panelWidth - 20);
    const maxY = Math.max(minY, window.innerHeight - panelHeight - 20);

    x = Math.max(minX, Math.min(x, maxX));
    y = Math.max(minY, Math.min(y, maxY));
    // const x = e.clientX - dragOffsetX;
    // const y = e.clientY - dragOffsetY;
    tooltipElement.style.left = x + 'px';
    tooltipElement.style.top = y + 'px';
    tooltipElement.style.bottom = 'auto';
    tooltipElement.style.right = 'auto';
    tooltipElement.style.transform = 'none';
}

function keepTooltipInViewport() {
    if (document.documentElement.classList.contains('android-app')) {
        positionAppTooltip();
        return;
    }
    if (window.innerWidth <= 1024 || !tooltipElement || getComputedStyle(tooltipElement).display === 'none') return;
    const rect = tooltipElement.getBoundingClientRect();
    const left = Math.max(20, Math.min(rect.left, Math.max(20, window.innerWidth - rect.width - 20)));
    const top = Math.max(20, Math.min(rect.top, Math.max(20, window.innerHeight - rect.height - 20)));
    if (Math.abs(left - rect.left) < 1 && Math.abs(top - rect.top) < 1) return;
    tooltipElement.style.left = left + 'px';
    tooltipElement.style.top = top + 'px';
    tooltipElement.style.bottom = 'auto';
}

function positionAppTooltip() {
    if (!tooltipElement || getComputedStyle(tooltipElement).display === 'none') return;
    const atm = document.querySelector('.atm-container');
    if (!atm) return;

    const atmRect = atm.getBoundingClientRect();
    const gap = 14;
    const margin = 16;
    const rightSpace = window.innerWidth - atmRect.right - gap - margin;
    const leftSpace = atmRect.left - gap - margin;
    const side = rightSpace >= 135 ? 'right' : leftSpace >= 135 ? 'left' : null;
    const width = side ? Math.min(280, side === 'right' ? rightSpace : leftSpace) : Math.min(240, window.innerWidth - margin * 2);
    const left = side === 'right' ? atmRect.right + gap : side === 'left' ? atmRect.left - gap - width : window.innerWidth - width - margin;
    const top = side ? Math.max(16, atmRect.top + 12) : 68;

    tooltipElement.classList.toggle('app-side-tooltip', Boolean(side));
    tooltipElement.style.setProperty('--app-tooltip-left', `${Math.round(left)}px`);
    tooltipElement.style.setProperty('--app-tooltip-top', `${Math.round(top)}px`);
    tooltipElement.style.setProperty('--app-tooltip-width', `${Math.round(width)}px`);
}

function stopDrag() {
    if (isDragging) {
        isDragging = false;
        tooltipElement.classList.remove('dragging');
    }
}

//Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function () {
    //Инициализация только если панель существует
    if (document.getElementById('trainingTooltip')) {
        initTooltipDrag();
    }
});

// Touch-версия
function startDragTouch(e) {
    if (e.target.closest('.training-tooltip-skip')) return;
    const touch = e.touches[0];
    isDragging = true;
    const rect = tooltipElement.getBoundingClientRect();
    dragOffsetX = touch.clientX - rect.left;
    dragOffsetY = touch.clientY - rect.top;
    tooltipElement.classList.add('dragging');
    e.preventDefault();
}

function onDragTouch(e) {
    if (!isDragging) return;
    const touch = e.touches[0];
    const x = touch.clientX - dragOffsetX;
    const y = touch.clientY - dragOffsetY;
    tooltipElement.style.left = x + 'px';
    tooltipElement.style.top = y + 'px';
    tooltipElement.style.bottom = 'auto';
    tooltipElement.style.right = 'auto';
    tooltipElement.style.transform = 'none';
    e.preventDefault();
}

function stopDragTouch() {
    if (isDragging) {
        isDragging = false;
        tooltipElement.classList.remove('dragging');
    }
}


// ===== АВТО-СКРЫТИЕ ПОДСКАЗКИ ПРИ ФОКУСЕ (С ЗАДЕРЖКОЙ 2 СЕК) =====
document.addEventListener('focusin', (e) => {
    if (!e.target.matches('input, textarea')) return;
    if (typeof isTrainingMode === 'undefined' || !isTrainingMode) return;

    const isPortrait = window.innerHeight > window.innerWidth;
    const isMobile = window.innerWidth <= 1024;
    if (!isMobile || !isPortrait) return;

    const tooltip = document.getElementById('trainingTooltip');
    if (!tooltip) return;

    // Если подсказка уже скрыта — ничего не делаем
    if (getComputedStyle(tooltip).display === 'none') return;

    console.log('Фокус на поле: подсказка скроется через 2 секунды');

    // Отменяем предыдущий таймер, если он был (чтобы не было гонки)
    if (window.tooltipHideTimer) {
        clearTimeout(window.tooltipHideTimer);
    }

    // Запускаем новый таймер на 2 секунды
    window.tooltipHideTimer = setTimeout(() => {
        // Проверяем, что пользователь всё ещё в режиме обучения
        if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
            // Скрываем подсказку, только если фокус всё ещё на поле
            // (если фокус ушёл, сработал focusout, который мог уже вернуть подсказку)
            if (document.activeElement && document.activeElement.matches('input, textarea')) {
                tooltip.style.setProperty('display', 'none', 'important');
                console.log('Подсказка скрыта по таймеру (прошло 2 сек)');
            }
        }
        window.tooltipHideTimer = null;
    }, 1000);
});

// ===== СОХРАНЕНИЕ СОСТОЯНИЯ В sessionStorage =====
function saveTrainingState() {
    if (typeof isTrainingMode === 'undefined') return;

    const state = {
        isTrainingMode: isTrainingMode,
        isTestingMode: isTestingMode,
        currentStepIndex: currentStepIndex
    };
    sessionStorage.setItem('tellme7_training_state', JSON.stringify(state));
    console.log('Состояние сохранено:', state);
}

function restoreTrainingState() {
    const saved = sessionStorage.getItem('tellme7_training_state');
    if (!saved) return false;

    try {
        const state = JSON.parse(saved);
        if (!state.isTrainingMode && !state.isTestingMode) return false;

        isTrainingMode = state.isTrainingMode;
        isTestingMode = state.isTestingMode;
        currentStepIndex = state.currentStepIndex;

        console.log('Состояние восстановлено:', state);

        // Перезапускаем обучение с сохранённого шага
        if (typeof initTrainingSteps === 'function') {
            initTrainingSteps();
        }
        if (typeof showTrainingStep === 'function') {
            // Скрываем все экраны, кроме нужного
            // document.querySelectorAll('.atm-screen').forEach(s => s.style.display = 'none');
            // Показываем меню тренажёра? Нет, сразу шаг
            showTrainingStep(currentStepIndex);
        }
        return true;
    } catch (e) {
        console.error('Ошибка восстановления состояния:', e);
        return false;
    }
}

// Вызываем сохранение при каждом изменении шага
// В completeTrainingStep() в конце добавьте: saveTrainingState();
// В startTraining() в конце добавьте: saveTrainingState();

// === НОВАЯ ФУНКЦИЯ (добавляем в конец файла) ===
document.addEventListener('DOMContentLoaded', () => {
    // Даём всем скриптам загрузиться
    setTimeout(() => {
        if (typeof restoreTrainingState === 'function') {
            const restored = restoreTrainingState();
            if (restored) {
                console.log('Обучение восстановлено после поворота');
            }
        }
    }, 500);
});