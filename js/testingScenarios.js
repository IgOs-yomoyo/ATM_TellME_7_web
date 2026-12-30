// js/testingScenarios.js
// Значения количества банкнот для заявки
const cassetteLoadVariants = [
    { 1: 1200, 2: 1200, 3: 1200, 4: 1200 },
    { 1: 300, 2: 300, 3: 300, 4: 300 },
    { 1: 500, 2: 500, 3: 500, 4: 500 },
    { 1: 1000, 2: 1000, 3: 1000, 4: 1000 },
    { 1: 800, 2: 1000, 3: 1200, 4: 1500 }
];

function getRandomCassetteLoads() {
    const randomIndex = Math.floor(Math.random() * cassetteLoadVariants.length);
    return { ...cassetteLoadVariants[randomIndex] };
}


const testingScenarios = [
    {
        id: 'normal_cycle',
        title: 'Стандартный цикл обслуживания',
        description: 'Банкомат работает. Выполните стандартные шаги обслуживания.',

        // Начальное состояние: банкомат работает, день открыт, экран welcome
        initialState: {
            isOperationalDayOpen: true,
            screen: 'welcomeScreen',
            ndcStatus: 'ok',
            cassetteLoads: getRandomCassetteLoads()
        },

        // Шаги (пока просто для примера, потом свяжем с действиями)
        steps: [
            { id: 1, action: 'logoClick', message: 'Нажмите 5 раз на логотип OZON', expectedText: 'OZON' },
            { id: 2, action: 'enterOTP', message: 'Введите код инкассатора', expectedText: 'ВВОД' },
            { id: 3, action: 'getBalance', message: 'Нажмите кнопку "Получить баланс"', expectedText: 'ПОЛУЧИТЬ БАЛАНС' },
            { id: 4, action: 'closeBalanceReceipt', message: 'Нажмите "Меню инкассации" на экране', expectedText: 'МЕНЮ ИНКАССАЦИИ' },
            { id: 5, action: 'performCollection', message: 'Нажмите "Провести инкассацию"', expectedText: 'ПРОВЕСТИ ИНКАССАЦИЮ' },
            { id: 6, action: 'continueCollection', message: 'Нажмите "Продолжить"', expectedText: 'ПРОДОЛЖИТЬ' },
            { id: 7, action: 'switchToSupervisor', message: 'Переключите тумблер в SUPERVISOR', expectedText: 'SUPERVISOR' },
            { id: 8, action: 'loginInput', message: 'Введите код пользователя 100', expectedText: 'ВВОД' },
            { id: 9, action: 'passwordInput', message: 'Введите пароль 111111', expectedText: 'ВВОД' },
            { id: 10, action: 'openCloseDay', message: 'Нажмите "Открытие/закрытие операционного дня"', expectedText: 'ОТКРЫТИЕ/ЗАКРЫТИЕ' },
            { id: 11, action: 'additionalOperations', message: 'Нажмите "Дополнительные операции"', expectedText: 'ДОПОЛНИТЕЛЬНЫЕ ОПЕРАЦИИ' },
            { id: 12, action: 'resetHeldOption', message: 'Выберите "Сброс счётчика задержанных карт"', expectedText: 'СБРОС СЧЁТЧИКА ЗАДЕРЖАННЫХ КАРТ' },
            { id: 13, action: 'resetHeldCardCounter', message: 'Нажмите "ВЫБРАТЬ"', expectedText: 'ВЫБРАТЬ' },
            { id: 14, action: 'backToOpenCloseDayMenu', message: 'Нажмите "ВОЗВРАТ"', expectedText: 'ВОЗВРАТ' },
            { id: 15, action: 'recycler', message: 'Нажмите "Ресайклер"', expectedText: 'РЕСАЙКЛЕР' },
            { id: 16, action: 'closeRecyclerDay', message: 'Нажмите "Закрытие операционного дня"', expectedText: 'ЗАКРЫТИЕ ОПЕРАЦИОННОГО ДНЯ' },
            { id: 17, action: 'confirmCloseDay', message: 'Нажмите "ПОДТВЕРДИТЬ" (или "Закрыть день повторно")', expectedText: 'ПОДТВЕРДИТЬ' }, //Здесь нужно добавить "Закрыть день повторно"
            { id: 18, action: 'openSafeDoor', message: 'Откройте дверь сейфа' },
            { id: 19, action: 'replaceCassettes', message: 'Замените кассеты' },
            { id: 20, action: 'closeSafeDoor', message: 'Закройте дверь сейфа' },
            { id: 21, action: 'openDay', message: 'Открытие операционного дня', expectedText: 'ОТКРЫТИЕ ОПЕРАЦИОННОГО' },
            { id: 22, action: 'enterNoOfNotes_1', message: 'Введите количество банкнот в кассету 1', expectedText: 'ВВОД' },
            { id: 23, action: 'enterNoOfNotes_2', message: 'Введите количество банкнот в кассету 2', expectedText: 'ВВОД' },
            { id: 24, action: 'enterNoOfNotes_3', message: 'Введите количество банкнот в кассету 3', expectedText: 'ВВОД' },
            { id: 25, action: 'enterNoOfNotes_4', message: 'Введите количество банкнот в кассету 4', expectedText: 'ВВОД' },
            { id: 26, action: 'switchToNormal', message: 'Переключите тумблер в NORMAL' },
            { id: 27, action: 'backToNormalMode', message: 'Нажмите "В режим обслуживания клиентов"', expectedText: 'В РЕЖИМ ОБСЛУЖИВАНИЯ КЛИЕНТОВ' },
            { id: 28, action: 'logoClick', message: 'Снова нажмите 5 раз на логотип OZON' },
            { id: 29, action: 'enterOTP', message: 'Введите OTP-код' },
            { id: 30, action: 'getBalance', message: 'Нажмите "Получить баланс"', expectedText: 'ПОЛУЧИТЬ БАЛАНС' },
            { id: 31, action: 'exitButton', message: 'Нажмите кнопку "Выход"', expectedText: 'ВЫХОД' },
            { id: 32, action: 'diagnosticComplete', message: 'Нажмите 4-5-6 для диагностики' },
            { id: 33, action: 'toAppMainMenu', message: 'Нажмите "В ГЛАВНОЕ МЕНЮ"', expectedText: 'В ГЛАВНОЕ МЕНЮ' }
        ]
    },
     // 👇 НОВЫЙ СЦЕНАРИЙ
    {
        id: 'empty_atm',
        title: 'Пустой банкомат',
        description: 'Банкомат не в сети. NDC красный. Требуется диагностика и звонок в техподдержку.',
        
        initialState: {
            isOperationalDayOpen: false,
            screen: 'outOfServiceScreen',
            ndcStatus: 'oos',
            cassetteLoads: getRandomCassetteLoads()
        },
        
        steps: [
            { id: 1, action: 'diagnosticComplete', message: 'Нажмите 4-5-6 для проверки состояния устройств', needsKeyboard: true },
            { id: 2, action: 'callSupport', message: 'Нажмите на иконку трубки, чтобы позвонить в техподдержку', expectedText: '📞' },
            { id: 3, action: 'logoClick', message: 'Нажмите 5 раз на логотип OZON', expectedText: 'OZON' },
            { id: 4, action: 'enterOTP', message: 'Введите код инкассатора', expectedText: 'ВВОД' },
            { id: 5, action: 'getBalance', message: 'Нажмите кнопку "Получить баланс"', expectedText: 'ПОЛУЧИТЬ БАЛАНС' },
            { id: 6, action: 'closeBalanceReceipt', message: 'Нажмите "Меню инкассации" на экране', expectedText: 'МЕНЮ ИНКАССАЦИИ' },
            { id: 7, action: 'performCollection', message: 'Нажмите "Провести инкассацию"', expectedText: 'ПРОВЕСТИ ИНКАССАЦИЮ' },
            { id: 8, action: 'continueCollection', message: 'Нажмите "Продолжить"', expectedText: 'ПРОДОЛЖИТЬ' },
            { id: 9, action: 'switchToSupervisor', message: 'Переключите тумблер в SUPERVISOR', expectedText: 'SUPERVISOR' },
            { id: 10, action: 'loginInput', message: 'Введите код пользователя 100', expectedText: 'ВВОД' },
            { id: 11, action: 'passwordInput', message: 'Введите пароль 111111', expectedText: 'ВВОД' },
            { id: 12, action: 'openCloseDay', message: 'Нажмите "Открытие/закрытие операционного дня"', expectedText: 'ОТКРЫТИЕ/ЗАКРЫТИЕ' },
            { id: 13, action: 'additionalOperations', message: 'Нажмите "Дополнительные операции"', expectedText: 'ДОПОЛНИТЕЛЬНЫЕ ОПЕРАЦИИ' },
            { id: 14, action: 'resetHeldOption', message: 'Выберите "Сброс счётчика задержанных карт"', expectedText: 'СБРОС СЧЁТЧИКА' },
            { id: 15, action: 'resetHeldCardCounter', message: 'Нажмите "ВЫБРАТЬ"', expectedText: 'ВЫБРАТЬ' },
            { id: 16, action: 'backToOpenCloseDayMenu', message: 'Нажмите "ВОЗВРАТ"', expectedText: 'ВОЗВРАТ' },
            { id: 17, action: 'recycler', message: 'Нажмите "Ресайклер"', expectedText: 'РЕСАЙКЛЕР' },
            { id: 18, action: 'closeRecyclerDay', message: 'Нажмите "Закрытие операционного дня"', expectedText: 'ЗАКРЫТИЕ ОПЕРАЦИОННОГО ДНЯ' },
            { id: 19, action: 'confirmCloseDayAgain', message: 'Нажмите "Закрыть день повторно"', expectedText: 'ЗАКРЫТЬ ДЕНЬ ПОВТОРНО' },
            { id: 20, action: 'confirmCloseDay', message: 'Подтверждение закрытия операционного дня', expectedText: 'ПОДТВЕРДИТЬ'},   
            { id: 21, action: 'openSafeDoor', message: 'Откройте дверь сейфа', expectedText: 'ОТКРЫТЬ ДВЕРЬ СЕЙФА' },
            { id: 22, action: 'replaceCassettes', message: 'Замените кассеты', expectedText: 'ЗАМЕНИТЬ КАССЕТЫ' },
            { id: 23, action: 'closeSafeDoor', message: 'Закройте дверь сейфа', expectedText: 'ЗАКРЫТЬ ДВЕРЬ СЕЙФА' },
            { id: 24, action: 'openDay', message: 'Открытие операционного дня', expectedText: 'ОТКРЫТИЕ ОПЕРАЦИОННОГО' },
            { id: 25, action: 'enterNoOfNotes_1', message: 'Введите количество банкнот в кассету 1', expectedText: 'ВВОД' },
            { id: 26, action: 'enterNoOfNotes_2', message: 'Введите количество банкнот в кассету 2', expectedText: 'ВВОД' },
            { id: 27, action: 'enterNoOfNotes_3', message: 'Введите количество банкнот в кассету 3', expectedText: 'ВВОД' },
            { id: 28, action: 'enterNoOfNotes_4', message: 'Введите количество банкнот в кассету 4', expectedText: 'ВВОД' },
            { id: 29, action: 'switchToNormal', message: 'Переключите тумблер в NORMAL', expectedText: 'NORMAL' },
            { id: 30, action: 'backToNormalMode', message: 'Нажмите "В режим обслуживания клиентов"', expectedText: 'В РЕЖИМ ОБСЛУЖИВАНИЯ КЛИЕНТОВ' },
            { id: 31, action: 'logoClick', message: 'Снова нажмите 5 раз на логотип OZON', expectedText: 'OZON' },
            { id: 32, action: 'enterOTP', message: 'Введите OTP-код', expectedText: 'ВВОД' },
            { id: 33, action: 'getBalance', message: 'Нажмите "Получить баланс"', expectedText: 'ПОЛУЧИТЬ БАЛАНС' },
            { id: 34, action: 'exitButton', message: 'Нажмите кнопку "Выход"', expectedText: 'ВЫХОД' },
            { id: 35, action: 'diagnosticComplete', message: 'Нажмите 4-5-6 для диагностики', needsKeyboard: true },
            { id: 36, action: 'toAppMainMenu', message: 'Нажмите "В ГЛАВНОЕ МЕНЮ"', expectedText: 'В ГЛАВНОЕ МЕНЮ' }
        ]
    }
];