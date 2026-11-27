//=== OTP МЕНЕДЖЕР ===

let otpCode = null;
let otpTimer = null;
let otpTimeLeft = 600;
let logoClickCount = 0;
let logoClickTimer = null;

// Генерация OTP кода (6 цифр)
function generateOTP() {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('Сгенерирован OTP код:', code);
    return code;
}

// Запуск OTP таймера
function startOTPTimer() {
    otpTimeLeft = 600;
    // updateTimerDisplay();

    if (otpTimer) clearInterval(otpTimer);

    otpTimer = setInterval(() => {
        otpTimeLeft--;
        console.log('⏱ Осталось секунд:', otpTimeLeft);
        // updateTimerDisplay();

        if (otpTimeLeft <= 0) {
            clearInterval(otpTimer);
            otpTimer = null;
            //Генерируем новый код
            otpCode = generateOTP();
            sessionStorage.setItem('tellme7_otp_code', otpCode);
            const codeDisplay = document.getElementById('otpCodeValue');
            if (codeDisplay) {
                codeDisplay.textContent = otpCode;
                console.log('🔄 Новый OTP код сгенерирован:', otpCode);
            }
            otpTimeLeft = 600;
            // updateTimerDisplay();
            startOTPTimer();
        }
    }, 1000);  
}

// Обновление отображения таймера
// function updateTimerDisplay() {
//     const timerEl = document.getElementById('otpTimer');
//     if (!timerEl) return;

//     const minutes = Math.floor(otpTimeLeft / 60);
//     const seconds = otpTimeLeft % 60;
//     timerEl.textContent = `⏱ ${minutes}:${seconds.toString().padStart(2, '0')}`;

//     timerEl.classList.remove('warning', 'danger');
//     if (otpTimeLeft < 60) {
//         timerEl.classList.add('danger');
//     } else if (otpTimeLeft < 120) {
//         timerEl.classList.add('warning');
//     }
// }

// Обработчик кликов по логотипу
function handleLogoClick() {
    console.log('Логотип нажат, счетчик:', logoClickCount + 1);

    logoClickCount++;
    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => {
        logoClickCount = 0;
    }, 3000);

    if (logoClickCount >= 5) {
        // Проверяем действие. Добавлено 09.11
        if (typeof checkTestAction === 'function') {
            if (!checkTestAction('logoClick')) {
                logoClickCount = 0; // Сбрасываем счётчик, если действие неверное
                return;
            }
        }
        logoClickCount = 0;
        clearTimeout(logoClickTimer);
        logoClickTimer = null;

        //Явно скрываем welcomeScreen
        const welcomeScreen = document.getElementById('welcomeScreen');
        if (welcomeScreen) {
            welcomeScreen.style.display = 'none';
            console.log('welcomeScreen скрыт');
        }

        //Скрываем все экраны
        document.querySelectorAll('.atm-screen').forEach(screen => {
            screen.style.display = 'none';
        });

        //Завершаем шаг в режиме обучения
        if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
            console.log('Шаг 1 завершён');
            completeTrainingStep('logoClick');
        }
        showOTPScreen();
    }
}

function updateOTPInputMode() {
    const screen = document.getElementById('inputOTPCodeScreen');
    const input = document.getElementById('otpInput');
    if (!screen || !input || getComputedStyle(screen).display === 'none') return;


    const isMobile = window.innerWidth <= 1024 && !document.documentElement.classList.contains('android-app');
    const isPortrait = window.innerHeight > window.innerWidth;

    if (isMobile && isPortrait) {
        //Портрет - системная клавиатура
        input.readOnly = false;
        input.setAttribute('inputmode', 'numeric');
        input.focus();
    } else if (isMobile) {
        //Ландшафт - виртуальная
        // input.readOnly = true;
        // input.setAttribute('inputmode', 'none');
        input.readOnly = true;
        input.setAttribute('inputmode', 'none');
        input.setAttribute('readonly', 'readonly');
        if (document.activeElement === input) {
            input.blur();
        }
    } else {
        //Декстоп - физическая
        input.removeAttribute('readonly');
        input.readOnly = false;
        input.setAttribute('inputmode', 'numeric');
        input.focus();
    }
}



window.addEventListener('resize', updateOTPInputMode);

// Показ экрана ввода OTP
function showOTPScreen() {
    console.log('🔐 Показ экрана ввода OTP');

    if (otpTimer) {
        clearInterval(otpTimer);
        otpTimer = null;
    }

    // Скрываем все экраны
    document.querySelectorAll('.atm-screen').forEach(screen => {
        screen.style.display = 'none';
    });
    console.log('Все экраны скрыты');

    //Проверяем welcomeScreen
    const welcomeScreen = document.getElementById('welcomeScreen');
    console.log('welcomeScreen display:', welcomeScreen ? welcomeScreen.style.display : 'null');

    // Показываем экран OTP
    const otpScreen = document.getElementById('inputOTPCodeScreen');
    if (otpScreen) {
        otpScreen.style.display = 'flex';
        console.log('OTP экран показан');
    }

    // Генерируем и показываем OTP код
    // otpCode = generateOTP();
    // const codeDisplay = document.getElementById('otpCodeValue');
    // if (codeDisplay) {
    //     codeDisplay.textContent = otpCode;
    // }

    let savedOtp = sessionStorage.getItem('tellme7_otp_code');
    if (savedOtp) {
        otpCode = savedOtp;
        console.log('OTP: взят сохранённый код', otpCode);
    } else {
        otpCode = generateOTP();
        sessionStorage.setItem('tellme7_otp_code', otpCode);
        console.log('OTP: сгенерирован новый код', otpCode);
    }

    const codeDisplay = document.getElementById('otpCodeValue');
    if (codeDisplay) {
        codeDisplay.textContent = otpCode;
    }

    //Очищаем поле ввода и настраиваем под устройство
    const input = document.getElementById('otpInput');
    if (input) {
        input.value = '';

        updateOTPInputMode();

        const isPortrait = window.innerHeight > window.innerWidth;

        if (isPortrait || window.innerWidth > 1024) {
            // Фокус только в портрете или на десктопе
            setTimeout(() => {
                if (input && getComputedStyle(otpScreen).display !== 'none') {
                    input.focus();
                    console.log('OTP: фокус установлен на поле ввода');
                }
            }, 100);
        } else {
            //Ландшафт на мобильном - принудительно снимаем фокус
            if (document.activeElement === input) {
                input.blur();
                console.log('OTP: фокус снят, потому что ландшафт');
            }
        }
    }
    // Запускаем таймер
    startOTPTimer();
}

// Отправка OTP кода
function submitOTP() {
    const input = document.getElementById('otpInput');
    const enteredCode = input.value.trim();

    if (!enteredCode) {
        alert('Введите OTP код');
        input.focus();
        return;
    }

    if (enteredCode.length !== 6 || !/^\d{6}$/.test(enteredCode)) {
        alert('Введите 6-значный цифровой код');
        input.value = '';
        input.focus();
        return;
    }

    if (enteredCode === otpCode) {
        // Проверяем действие. Добавлено 09.11
        if (typeof checkTestAction === 'function') {
            if (!checkTestAction('enterOTP')) return;
        }
        console.log('✅ OTP код верный!');
        // Останавливаем таймер
        if (otpTimer) {
            clearInterval(otpTimer);
            otpTimer = null;
        }
        // Переходим в меню инкассации
        showMainScreen();

        //Завершение шага в режиме обучения
        if (typeof isTrainingMode !== 'undefined' && isTrainingMode) {
            console.log('Шаг 2 завершён');
            completeTrainingStep('enterOTP');
        }

    } else {
        console.log('❌ Неверный OTP код. Введено:', enteredCode, 'Ожидалось:', otpCode);
        alert('Неверный OTP код. Попробуйте снова.');

        //Сбрасываем поле и фокус
        input.value = '';
        input.focus();
    }
}

// Обработчик кнопки Enter
document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('otpInput');
    if (input) {
        input.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                submitOTP();
            }
        });
        //Ограничиваем ввод только цифрами
        input.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').slice(0, 6);
        });
    }
});

function initMainMenu() {
    console.log('initMainMenu вызвана');

    //Сбрасываем состояние кнопок
    isBalanceButtonUsed = false;
    isCollectionButtonUsed = false;
    isCollectionMode = false;

    //Кнопка ПОЛУЧИТЬ БАЛАНС активна
    const balanceBtn = document.getElementById('balanceBtn');
    if (balanceBtn) {
        balanceBtn.classList.remove('btn-disabled');
        balanceBtn.disabled = false;
        console.log('Кнопка Получить баланс активна');
    }

    //Кнопка ПРОВЕСТИ ИНКАССАЦИЮ неактивна
    const collectBtn = document.getElementById('collectBtn');
    if (collectBtn) {
        collectBtn.classList.add('btn-disabled');
        collectBtn.disabled = true;
        console.log('Кнопка Провести инкассацию активна');
    }
}

// Показ главного экрана (меню инкассации)
function showMainScreen() {
    console.log('📋 Показ главного экрана');

    document.querySelectorAll('.atm-screen').forEach(screen => {
        screen.style.display = 'none';
    });

    const mainScreen = document.getElementById('mainScreen');
    if (mainScreen) {
        mainScreen.style.display = 'block';
        // Инициализируем кнопки
        if (typeof initMainMenu === 'function') {
            initMainMenu();
            console.log('Функция initMainMenu вызвана');
        }
    }
}

// === Виртуальная клавиатура === 

function vkbInput(digit) {
    const input = document.getElementById('otpInput');
    if (!input) return;

    if (input.value.length < 6) {
        input.value += digit;
        console.log('Введено:', input.value);
    }
}

function vkbClear() {
    const input = document.getElementById('otpInput');
    if (!input) return;

    input.value = input.value.slice(0, -1);
    console.log('Удалено, осталось:', input.value);
}

function vkbSubmit() {
    console.log('Подтверждение ввода OTP');
    submitOTP();
}

// Принудительное обновление режима ввода OTP при повороте экрана
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        // 👇 Проверяем размеры ЗДЕСЬ, а не в момент события
        const isPortrait = window.innerHeight > window.innerWidth;
        const isMobile = window.innerWidth <= 1024;

        console.log('ПОВОРОТ (через 300мс): isMobile:', isMobile, 'isPortrait:', isPortrait);

        const otpScreen = document.getElementById('inputOTPCodeScreen');
        if (otpScreen && getComputedStyle(otpScreen).display !== 'none') {
            if (isMobile && !isPortrait) {
                // Ландшафт — принудительно выключаем системную
                const input = document.getElementById('otpInput');
                if (input) {
                    input.readOnly = true;
                    input.setAttribute('inputmode', 'none');
                    input.setAttribute('readonly', 'readonly');
                    input.blur();
                    console.log('OTP: принудительный blur для ландшафта');
                }
            } else {
                // Портрет — обновляем через функцию
                updateOTPInputMode();
            }
        }
    }, 300);
});