// Класс из ЛР4 (для вывода в консоль)
class FormDataLogger {
    constructor(login, password, consent) {
        this.login = login;
        this.password = password;
        this.consent = consent;
        this.timestamp = new Date().toLocaleString('ru-RU');
    }

    print() {
        console.log('=== Данные формы ===');
        console.log('Логин:', this.login);
        console.log('Пароль:', '*'.repeat(this.password.length));
        console.log('Согласие:', this.consent ? 'да' : 'нет');
        console.log('Время:', this.timestamp);
    }
}

const form = document.getElementById('user-form');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const consentInput = document.getElementById('consent');
const submitBtn = document.getElementById('submit-btn');

// Функция проверки валидности всей формы
function checkFormValidity() {
    const isLoginValid = loginInput.value.trim().length >= 4;
    const isPasswordValid = passwordInput.value.length >= 6;
    const isConsentValid = consentInput.checked;

    // Блокируем/разблокируем кнопку
    submitBtn.disabled = !(isLoginValid && isPasswordValid && isConsentValid);
}

// === 1. ДИНАМИЧЕСКАЯ ПРОВЕРКА ПРИ ВВОДЕ ===
loginInput.addEventListener('input', (e) => {
    const hint = document.getElementById('login-hint');
    if (e.target.value.trim().length < 4) {
        hint.textContent = 'Логин должен быть не менее 4 символов';
        hint.style.color = 'red';
    } else {
        hint.textContent = 'Логин корректен';
        hint.style.color = 'green';
    }
    checkFormValidity();
});

passwordInput.addEventListener('input', (e) => {
    const hint = document.getElementById('password-hint');
    if (e.target.value.length < 6) {
        hint.textContent = 'Пароль должен быть не менее 6 символов';
        hint.style.color = 'red';
    } else {
        hint.textContent = 'Пароль надежный';
        hint.style.color = 'green';
    }
    checkFormValidity();
});

consentInput.addEventListener('change', (e) => {
    const hint = document.getElementById('consent-hint');
    if (!e.target.checked) {
        hint.textContent = 'Необходимо согласие на обработку данных';
    } else {
        hint.textContent = '';
    }
    checkFormValidity();
});


// === 2. ОТПРАВКА НА СЕРВЕР (POST) ===
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const data = {
        login: loginInput.value.trim(),
        password: passwordInput.value,
        consent: consentInput.checked,
        date: new Date().toISOString()
    };

    try {
        // Отправляем POST-запрос на mock-сервер
        const response = await fetch('http://localhost:8000/submissions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }

        // Если успешно — выводим в консоль (ЛР4) и очищаем
        const result = await response.json();
        const logger = new FormDataLogger(data.login, data.password, data.consent);
        logger.print();
        
        alert('Данные успешно отправлены на сервер!');
        form.reset();
        
        // Сбрасываем подсказки и блокируем кнопку обратно
        document.querySelectorAll('.form__hint').forEach(el => el.textContent = '');
        checkFormValidity();

    } catch (error) {
        console.error('Ошибка отправки:', error);
        alert('Не удалось отправить данные. Проверьте, запущен ли сервер.');
    }
});