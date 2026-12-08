// ====== normal_supervisor.js =======
// ====== логика переключения между режимами normal и supervisor ========

// let currentMode = 'normal';
window.pendingModeSwitch = null;

//Функция для получения текущего режима переключателя
function getCurrentMode() {
    const checkbox = document.getElementById('modeCheckbox');
    console.log('Current Mode:', getCurrentMode);
    return checkbox && checkbox.checked ? 'supervisor' : 'normal';
    
}

// Показывает клиентский экран (welcome или outOfService) в зависимости от состояния дня
function showClientScreen() {
    // Проверяем положение переключателя
    if (getCurrentMode() === 'supervisor') {
        console.log('Переключатель в режиме supervisor. Остаёмся в режиме оператора');
        return;
    }

    // Переключатель в normal
    const welcomeScreen = document.getElementById('welcomeScreen');
    const outOfServiceScreen = document.getElementById('outOfServiceScreen');
    const isDayOpen = (typeof isDayOpened === 'function') ? isDayOpened() : false;

    if (isDayOpen) {
        if (welcomeScreen) welcomeScreen.style.display = 'block';
        if (outOfServiceScreen) outOfServiceScreen.style.display = 'none';
        // if (typeof startCarousel === 'function') startCarousel(); 
    } else {
        if (welcomeScreen) welcomeScreen.style.display = 'none';
        if (outOfServiceScreen) outOfServiceScreen.style.display = 'block';
    }

    if (typeof updateDiagnosticButtonsVisibility === 'function') {
        setTimeout(updateDiagnosticButtonsVisibility, 100);
    }
}

// Функция для экрана авторизации – очистка полей
function resetAuth() {
    document.getElementById('loginInput').value = '';
    document.getElementById('passwordInput').value = '';
}

// Отмена авторизации – зависит от положения переключателя
// Переписываем функцию cancelAuth()
function cancelAuth() {
    // Скрываем экран авторизации
    const authScreen = document.getElementById('authScreen');
    if (authScreen) authScreen.style.display = 'none';

    // Показываем экран с предупреждением
    const keySwitchScreen = document.getElementById('keySwitchScreen');
    if (keySwitchScreen) keySwitchScreen.style.display = 'block';
}

// Функция для кнопки Продолжить
function continueToNormal() {
    // Проверяем положение переключателя
    const checkbox = document.getElementById('modeCheckbox');
    const isSupervisorMode = checkbox && checkbox.checked;

    if (isSupervisorMode) {
        // Если тумблер в supervisor - показываем предупреждение и не идём дальше
        alert('Переведите ключ оператора в рабочее положение.');
        return;
    }

    // Тумблер в normal - переходим дальше
    // Скрываем экран предупреждения
    const keySwitchScreen = document.getElementById('keySwitchScreen');
    if (keySwitchScreen) keySwitchScreen.style.display = 'none';

    // Показываем экран Банкомат не обслуживает
    const outOfService = document.getElementById('outOfServiceScreen');
    if (outOfServiceScreen) outOfServiceScreen.style.display = 'block';
    
    // Через 5 секунд показываем welcomeScreen
    setTimeout(() => {
        const outOfService = document.getElementById('outOfServiceScreen');
        const welcomeScreen = document.getElementById('welcomeScreen');
        if (outOfService) outOfService.style.display = 'none';
        if (welcomeScreen) {
            welcomeScreen.style.display = 'block';
            if (typeof startCarousel === 'function') startCarousel();
        }
    }, 5000);
}
// function cancelAuth() {
//     const checkbox = document.getElementById('modeCheckbox');
//     const isSupervisorMode = checkbox && checkbox.checked;

//     if (isSupervisorMode) {
//         alert('Переведите ключ оператора в рабочее положение');
//         return; // не закрываем authScreen
//     }

//     const authScreen = document.getElementById('authScreen');
//     if (authScreen) authScreen.style.display = 'none';
//     window.pendingModeSwitch = null;
//     // showClientScreen();

//     //Показываем outOfServiceScreen
//     const outOfServiceScreen = document.getElementById('outOfServiceScreen');
//     const welcomeScreen = document.getElementById('welcomeScreen');

//     if (outOfServiceScreen) {
//         outOfServiceScreen.style.display = 'block';
//     }
//     if (welcomeScreen) {
//         welcomeScreen.style.display = 'none';
//     }

//     // Очищаем предыдущий таймер
//     if (window.outOfServiceScreenTimer) {
//         clearTimeout(window.outOfServiceScreenTimer);
//         window.outOfServiceScreenTimer = null;
//     }

    // Запускае новый таймер на 5 секунд
    // if (window.outOfServiceScreenTimer) {
    //     clearTimeout(window.outOfServiceScreenTimer);
    // }

//     window.outOfServiceScreenTimer = setTimeout(() => {
//         // Проверяем положение переключателя
//         if (getCurrentMode() === 'supervisor') {
//             console.log('Таймер: переключатель в supervisor, welcomeScreen не показываем');
//             window.outOfServiceScreenTimer = null;
//             return;
//         }
//         // Проверяем, что день открыт и что режим не изменился
//         const isDayOpen = (typeof isDayOpened === 'function') ? isDayOpened() : false;

//         if (isDayOpen) {
//             const outOfServiceScreen = document.getElementById('outOfServiceScreen');
//             const welcomeScreen = document.getElementById('welcomeScreen');

//             if (welcomeScreen) {
//                 welcomeScreen.style.display = 'block';
//             }
//             if (outOfServiceScreen) {
//                 outOfServiceScreen.style.display = 'none';
//             }

//             if (typeof startCarousel === 'function') startCarousel();
//         }
//         window.outOfServiceScreenTimer = null;
//     }, 5000);
// }

//Настройка обработчиков ввода. Вызывается при открытии экрана авторизации
function setupAuthInput() {
    console.log('setupAuthInput запущена')
    const loginInput = document.getElementById('loginInput');
    const passwordInput = document.getElementById('passwordInput');
    const submitBtn = document.querySelector('#authScreen .enter-btn');
    // const submitBtn = document.querySelector('#authScreen .auth-submit-btn');

    if (!loginInput || !passwordInput) return;

    // Удаляем старые обработчики, чтобы не дублировать. 
    loginInput.removeEventListener('keypress', onLoginKeyPress);
    passwordInput.removeEventListener('keypress', onPasswordKeyPress);
    if (submitBtn) {
        submitBtn.removeEventListener('click', onAuthSubmitClick);
    }

    // Добавляем новые обработчики
    loginInput.addEventListener('keypress', onLoginKeyPress);
    passwordInput.addEventListener('keypress', onPasswordKeyPress);

    // Обработчик для кнопки Ввод - переключает фокус или отправляет форму
    if (submitBtn) {
        submitBtn.addEventListener('click', onAuthSubmitClick);
    }
}



// Обработчик для поля "Код пользователя"
function onLoginKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();

        if (isTrainingMode && event.currentTarget.value === '100') {
            completeTrainingStep('loginInput');
        }

        const passwordInput = document.getElementById('passwordInput');
        if (passwordInput) {
            passwordInput.focus();
        }
    }
}

// Обработчик для поля "Пароль"
function onPasswordKeyPress(event) {
    console.log('onPasswordKeyPress, key:', event.key);
    if (event.key === 'Enter') {
        event.preventDefault();
        console.log('Вызов submitAuth из onPasswordKeyPress');

        // Вызываем проверку авторизации
        submitAuth();
    }
}

// Обработчик для кнопки Ввод
function onAuthSubmitClick(event) {
    // event.preventDefault();
    if (event) event.preventDefault();

    //Если режим обучения - используем виртуальную клавиатуру
    if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
        globalVkbSubmit();
        return;
    }

    // Определяем, какое поле сейчас в фокусе
    const loginInput = document.getElementById('loginInput');
    const passwordInput = document.getElementById('passwordInput');
    const activeElement = document.activeElement;

    if (activeElement === loginInput) {
        
        //=== ПРОВЕРКА ДЛЯ РЕЖИМА ОБУЧЕНИЯ ===
        if (isTrainingMode) {
            completeTrainingStep('loginInput');
        }

        // Если фокус на поле Код пользователя, переключаемся на поле Пароль
        if (passwordInput) {
            passwordInput.focus();
        }
    }else if (activeElement === passwordInput) {
        submitAuth();
    }else {
        if (loginInput.value && !passwordInput.value) {
            //Логин есть, пароля нет - переключаемся на пароль
            passwordInput.focus();
        }else if (loginInput.value && passwordInput.value) {
            submitAuth();
        } else {
            loginInput.focus();
        }
    }
}

// Отправка формы авторизации
function submitAuth() {
    const login = document.getElementById('loginInput').value;
    const password = document.getElementById('passwordInput').value;

    console.log('submitAuth вызвана');
    console.log('login:', login);
    console.log('password:', password);
    console.log('isTrainingMode:', isTrainingMode);

    if (login === '100' && password === '111111') {
        // 👇 ПРОВЕРКА ДЛЯ ТЕСТА (логин) 09.11
        if (typeof checkTestAction === 'function') {
            if (!checkTestAction('loginInput')) return;
        }

        // ... и сразу за ним проверка для пароля ...
        if (typeof checkTestAction === 'function') {
            if (!checkTestAction('passwordInput')) return;
        }

        //=== ПРОВЕРКА ДЛЯ РЕЖИМА ОБУЧЕНИЯ ===
        if (isTrainingMode) {
            completeTrainingStep('loginInput');
            completeTrainingStep('passwordInput');
        }

        onAuthSuccess();
        resetAuth();
    } else {
        alert('Неверный код пользователя или пароль');
        resetAuth();
        // Не сбрасываем чекбокс, не меняем режим – остаёмся на authScreen, фокус на поле Код пользователя
        const loginInput = document.getElementById('loginInput');
        if (loginInput) loginInput.focus();
    }
}

// Успешная авторизация – переключаем в режим Supervisor
function onAuthSuccess() {
    if (window.pendingModeSwitch === 'supervisor') {
        // currentMode = 'supervisor';
        const checkbox = document.getElementById('modeCheckbox');
        if (checkbox && !checkbox.checked) checkbox.checked = true;
        const authScreen = document.getElementById('authScreen');
        const supervisorScreen = document.getElementById('supervisorScreen');
        if (authScreen) authScreen.style.display = 'none';
        if (supervisorScreen) supervisorScreen.style.display = 'block';
        window.pendingModeSwitch = null;
    }
}

// Запрос переключения в Supervisor (слайдер вверх)
function requestSupervisorMode() {
    // ====== Проверка режима обучения ======
    if (isTrainingMode) {
        completeTrainingStep('switchToSupervisor');
    }

    if (typeof checkTestAction === 'function' && isTestingModeActive) {
        const currentStep = currentTestScenario.steps[currentTestStepIndex];

        // Проверяем только если тест действительно ждёт переключения тумблера
        if (currentStep && currentStep.action === 'switchToSupervisor') {
            if (!checkTestAction('switchToSupervisor')) {
                // Если действие неверное - возвращаем тумблер обратно
                const checkbox = document.getElementById('modeCheckbox');
                if (checkbox) checkbox.checked = false;
                return;
            }
        }
    }

    const authScreen = document.getElementById('authScreen');
    document.querySelectorAll('.atm-container .atm-screen').forEach(screen => {
        screen.style.display = 'none';
    });
    if (authScreen) authScreen.style.display = 'block';
    setupAuthInput();

    //Настройка ввода для мобильного/десктопа
    const isMobile = window.innerWidth <= 1024 && !document.documentElement.classList.contains('android-app');
    const isPortrait = window.innerHeight > window.innerWidth;
    const loginInput = document.getElementById('loginInput');
    const passwordInput = document.getElementById('passwordInput');

    if(isMobile) {
        if (isPortrait) {
            if (loginInput) {
                loginInput.removeAttribute('readonly');
                loginInput.readOnly = false;
                loginInput.setAttribute('inputmode', 'numeric');
            }
            if (passwordInput) {
                passwordInput.removeAttribute('readonly');
                passwordInput.readOnly = false;
                passwordInput.setAttribute('inputmode', 'numeric');
            }
        } else {
            // Если ландшафт - виртуальная клавиатура, отключаем системную
            if (loginInput) {
                // loginInput.removeAttribute('readonly');
                loginInput.readOnly = true;
                loginInput.setAttribute('inputmode', 'none');
                loginInput.setAttribute('readonly', 'readonly');
            }
            if (passwordInput) {
                // passwordInput.removeAttribute('readonly');
                passwordInput.readOnly = true;
                passwordInput.setAttribute('inputmode', 'none');
                passwordInput.setAttribute('readonly', 'readonly');
            }
        }
        
    } else {
        // Если десктоп - системная клавиатура
        if (loginInput) {
            loginInput.removeAttribute('readonly');
            loginInput.readOnly = false;
            loginInput.setAttribute('inputmode', 'numeric');
        }
        if (passwordInput) {
            passwordInput.removeAttribute('readonly');
            passwordInput.readOnly = false;
            passwordInput.setAttribute('inputmode', 'numeric');
        }
        console.log('Десктоп: физическая клавиатура');
    }

    // Ставим фокус на поле "Код пользователя" только в портрете или на десктопе
    if (isPortrait || !isMobile) {
        setTimeout(() => {
            const loginInput = document.getElementById('loginInput');
            if (loginInput) loginInput.focus();
        }, 100);
    } else {
        //В ландшафте принудительно убираем фокус, если он был.
        setTimeout(() => {
            if (loginInput && document.activeElement === loginInput) {
                loginInput.blur();
            }
        }, 100);
    }
    
    window.pendingModeSwitch = 'supervisor';
    resetAuth();
}

// Переключение в Normal (слайдер вниз)
// Просто переключаем клавишу (переключаем режим), но без переключения экранов. 
function switchToNormalMode() {
    // Проверка для теста
    if (typeof checkTestAction === 'function' && isTestingModeActive) {
        if (!checkTestAction('switchToNormal')) {
            return;
        }
    }
        // currentMode = 'normal';
        window.pendingModeSwitch = null;
        console.log('currentMode установлен в Normal, экран не изменён');
}


// Выход из режима Supervisor (например, по кнопке в меню оператора)
function exitSupervisorMode() {
    console.log('Функция exitSupervisorMode');
    // currentMode = 'normal';
    // console.log('Текущий режим:' [currentMode]);
    const supervisorScreen = document.getElementById('supervisorScreen');
    const authScreen = document.getElementById('authScreen');
    if (supervisorScreen) supervisorScreen.style.display = 'none';
    if (authScreen) authScreen.style.display = 'none';
    showClientScreen();
    const checkbox = document.getElementById('modeCheckbox');
    if (checkbox && checkbox.checked) checkbox.checked = false;
}

// Инициализация переключателя режимов (вызывается после загрузки DOM)
function initModeSwitch() {
    const checkbox = document.getElementById('modeCheckbox');
    if (!checkbox) return;

    console.log('initModeSwitch вызвана. Чекбокс:', checkbox);
    // checkbox.checked = (currentMode === 'supervisor');
    checkbox.checked = false;
    checkbox.addEventListener('change', function(e) {
        console.log('СОБЫТИЕ CHANGE: checked =', this.checked);
        if (this.checked) {
            requestSupervisorMode();
        } else {
            switchToNormalMode();
        }
    });
}

// Автоматический запуск инициализации после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    if (typeof initModeSwitch === 'function') initModeSwitch();
});

// Экран 4-5-6
let diagnosticKeySequence = [];
const DIAGNOSTIC_CODE = ['4', '5', '6'];
let diagnosticTimer = null;

function checkDiagnosticSequence(key) {
    console.log('Проверка клавиш:', key);
    diagnosticKeySequence.push(key);

    if (diagnosticKeySequence.length > 3) {
        diagnosticKeySequence.shift();
    }

    if (diagnosticKeySequence.length === 3) {
        if (diagnosticKeySequence.join('') === DIAGNOSTIC_CODE.join('')) {
            diagnosticKeySequence = [];

            openDiagnostics();
            return true;
        }
    }
    return false;
}

function openDiagnostics() {

    // Проверка для режима тестирования
    if (typeof checkTestAction === 'function') {
    if (!checkTestAction('diagnosticComplete')) return;
    }

    // Проверяем переключатель
    if (getCurrentMode() === 'supervisor') {
        console.log('Режим диагностики доступен в режиме "Normal"');
        return;
    }
    
    const welcomeScreen = document.getElementById('welcomeScreen');
    const outOfServiceScreen = document.getElementById('outOfServiceScreen');
    const diagnosticScreen = document.getElementById('diagnosticScreen');

    console.log('welcomeScreen:', welcomeScreen);           
    console.log('outOfServiceScreen:', outOfServiceScreen); 
    console.log('diagnosticScreen:', diagnosticScreen);     

    if (!diagnosticScreen) {
        console.log ('Экран диагностики не найден');
        return;
    }


    // Проверяем видимость экранов
    const welcomeDisplay = welcomeScreen ? window.getComputedStyle(welcomeScreen).display: 'none';
    const outOfServiceDisplay = outOfServiceScreen ? window.getComputedStyle(outOfServiceScreen).display: 'none';


    console.log('welcomeDisplay:', welcomeDisplay);       
    console.log('outOfServiceDisplay:', outOfServiceDisplay);


    const welcomeVisible = welcomeDisplay !== 'none';
    const outOfServiceVisible = outOfServiceDisplay !== 'none';

    console.log('welcomeVisible:', welcomeVisible);         
    console.log('outOfServiceVisible:', outOfServiceVisible);


    if (!welcomeVisible && !outOfServiceVisible) {
        console.log('Диагностика доступна только на главном экране');
        return;
    }

    // Сохраняем текущий экран
    let previousScreen = null;
    if (welcomeVisible) {
        previousScreen = 'welcome';
    }else if (outOfServiceVisible) {
        previousScreen = 'outOfService';
    }
    
    // Скрываем текущий экран
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (outOfServiceScreen) outOfServiceScreen.style.display = 'none';

    // Показываем экран диагностики
    diagnosticScreen.style.display = 'block';
    console.log('Экран диагностики показан на 5 секунд');

    //Добавляем подсветку некоторых иконок в режиме обучения
    if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
        console.log('Режим обучения: подсвечиваем иконки');

        //Список нужных иконок
        const itemsToHighlight = ['РИДЕР', 'ДИСПЕНСЕР', 'МОДУЛЬ ПРИЁМА', 'СИСТЕМА NDC'];

        //Находим все элементы
        const diagnosticItems = document.querySelectorAll('.diagnostic-item');
        diagnosticItems.forEach(item => {
            const nameElement = item.querySelector('.diagnostic-name');
            if (nameElement) {
                const name = nameElement.textContent.trim();
                if (itemsToHighlight.includes(name)) {
                    item.classList.add('training-highlight');
                    console.log('Подсвечен: ${name}');
                }
            }
        });
    }

    //Запускаем таймер
    if (diagnosticTimer) {
        clearTimeout(diagnosticTimer);
    }

    diagnosticTimer = setTimeout(() => {
        if (diagnosticScreen) {
            diagnosticScreen.style.display = 'none';
        }
        if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
            console.log('Режим обучения: диагностика завершена, шаг завершён');
            completeTrainingStep('diagnosticComplete');
        }
        if (previousScreen === 'welcome' && welcomeScreen) {
            welcomeScreen.style.display = 'block';
            if (typeof startCarousel === 'function') startCarousel(); 
        }else if (previousScreen === 'outOfService' && outOfServiceScreen) {
            outOfServiceScreen.style.display = 'block';
        }
        diagnosticTimer = null;
        console.log('Диагностика закрыта');
    }, 5000);

}

// Обработчик клавиш
document.addEventListener('keydown', function(event) {
    // Игнорируем, есил фокус в поле ввода
    if (event.target.tagName === 'INPUT') return;

    //Проверяем введённые цифры
    if (event.key >= '0' && event.key <= '9') {
        checkDiagnosticSequence(event.key);
    }
});

console.log('Диагностика запущена');
