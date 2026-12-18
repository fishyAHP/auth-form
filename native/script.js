
// Получение элементов HTML

const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const remember = document.querySelector("#remember");
const message = document.querySelector("#message");

const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");

const socialButtons = document.querySelectorAll(".social-button");

// Данные тестового аккаунта

const correctEmail = "student@mail.com";
const correctPassword = "Student123";

// Вывод сообщения

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Проверка электронной почты

function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Проверка пароля

const validatePassword = (value) => {
    return value.length >= 8;
};

// Очистка ошибок

function clearErrors() {
    emailError.textContent = "";
    passwordError.textContent = "";

    email.removeAttribute("aria-invalid");
    password.removeAttribute("aria-invalid");

    showMessage("", "");
}

// Обработчик отправки формы

form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearErrors();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    let isValid = true;

    // Проверка почты

    if (!validateEmail(emailValue)) {
        emailError.textContent = "Введите корректную почту";
        email.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    // Проверка пароля

    if (!validatePassword(passwordValue)) {
        passwordError.textContent = "Минимум 8 символов";
        password.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Проверка данных аккаунта

    if (
        emailValue === correctEmail &&
        passwordValue === correctPassword
    ) {
        showMessage(
            "Авторизация прошла успешно!",
            "success"
        );

        localStorage.removeItem("userEmail");
        sessionStorage.removeItem("userEmail");

        if (remember.checked) {
            localStorage.setItem("userEmail", emailValue);
        } else {
            sessionStorage.setItem("userEmail", emailValue);
        }

        password.value = "";

    } else {
        showMessage(
            "Неверная почта или пароль",
            "failure"
        );
    }
});

// Восстановление сохранённых данных

function restoreSession() {
    const savedEmail =
        localStorage.getItem("userEmail");

    const sessionEmail =
        sessionStorage.getItem("userEmail");

    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
    } else if (sessionEmail) {
        email.value = sessionEmail;
    }
}

restoreSession();

// Обработка кнопок социальных сетей

socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showMessage(
            "Авторизация через соцсети пока недоступна",
            "failure"
        );
    });
});

// Очистка ошибок при изменении данных

email.addEventListener("input", clearErrors);
password.addEventListener("input", clearErrors);

// Новогодняя пасхалка

const logo = document.querySelector(".logo");

let clicks = 0;
let snowInterval = null;

function createSnowflake() {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";
    snowflake.setAttribute("aria-hidden", "true");

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = 10 + Math.random() * 20 + "px";
    snowflake.style.animationDuration = 3 + Math.random() * 5 + "s";

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 8000);
}

logo.addEventListener("click", () => {
    clicks++;

    if (clicks === 5) {
        clicks = 0;

        if (snowInterval === null) {
            snowInterval = setInterval(createSnowflake, 150);
        } else {
            clearInterval(snowInterval);
            snowInterval = null;

            document.querySelectorAll(".snowflake").forEach((flake) => {
                flake.remove();
            });
        }
    }
});