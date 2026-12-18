import { validateEmail, validatePassword } from "./validation";

// Типы данных
interface User {
    email: string;
    password: string;
}

type MessageType = "success" | "failure" | "";

// Получение элементов HTML

const form = document.querySelector<HTMLFormElement>("#login-form")!;
const email = document.querySelector<HTMLInputElement>("#email")!;
const password = document.querySelector<HTMLInputElement>("#password")!;
const remember = document.querySelector<HTMLInputElement>("#remember")!;

const message = document.querySelector<HTMLParagraphElement>("#message")!;

const emailError = document.querySelector<HTMLSpanElement>("#email-error")!;
const passwordError = document.querySelector<HTMLSpanElement>("#password-error")!;

const socialButtons = document.querySelectorAll<HTMLButtonElement>(".social-button");

// Данные тестового аккаунта

const correctUser: User = {
    email: "student@mail.com",
    password: "Student123"
};

// Вывод сообщения

function showMessage(text: string, type: MessageType): void {
    message.textContent = text;
    message.className = type;
}

// Очистка ошибок

function clearErrors(): void {
    emailError.textContent = "";
    passwordError.textContent = "";

    email.removeAttribute("aria-invalid");
    password.removeAttribute("aria-invalid");

    showMessage("", "");
}

// Обработчик отправки формы

form.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    clearErrors();

    const user: User = {
        email: email.value.trim(),
        password: password.value
    };

    let isValid: boolean = true;

    // Проверка почты

    if (!validateEmail(user.email)) {
        emailError.textContent = "Введите корректную почту";
        email.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    // Проверка пароля

    if (!validatePassword(user.password)) {
        passwordError.textContent = "Минимум 8 символов";
        password.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Проверка данных аккаунта

    if (user.email === correctUser.email && user.password === correctUser.password) {
        showMessage("Авторизация прошла успешно!", "success");

        localStorage.removeItem("userEmail");
        sessionStorage.removeItem("userEmail");

        if (remember.checked) {
            localStorage.setItem("userEmail", user.email);
        } else {
            sessionStorage.setItem("userEmail", user.email);
        }

        password.value = "";
    } else {
        showMessage("Неверная почта или пароль", "failure");
    }
});

// Восстановление сохранённых данных

function restoreSession(): void {
    const savedEmail: string | null = localStorage.getItem("userEmail");

    const sessionEmail: string | null = sessionStorage.getItem("userEmail");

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
        showMessage("Авторизация через соцсети пока недоступна", "failure");
    });
});

// Очистка ошибок при изменении данных

email.addEventListener("input", clearErrors);
password.addEventListener("input", clearErrors);

// Новогодняя пасхалка

const logo = document.querySelector<HTMLButtonElement>(".logo")!;

let clicks: number = 0;
let snowInterval: number | null = null;

function createSnowflake(): void {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";
    snowflake.setAttribute("aria-hidden", "true");

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = 10 + Math.random() * 20 + "px";
    snowflake.style.animationDuration = 3 + Math.random() * 5 + "s";

    document.body.appendChild(snowflake);

    window.setTimeout(() => {
        snowflake.remove();
    }, 8000);
}

logo.addEventListener("click", () => {
    clicks++;

    if (clicks === 5) {
        clicks = 0;

        if (snowInterval === null) {
            snowInterval = window.setInterval(createSnowflake, 150);
        } else {
            window.clearInterval(snowInterval);
            snowInterval = null;

            document.querySelectorAll(".snowflake").forEach((flake) => {
                flake.remove();
            });
        }
    }
});
