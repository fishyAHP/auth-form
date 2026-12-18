import { describe, it, expect } from "vitest";
import { validateEmail, validatePassword } from "./validation";

describe("Проверка электронной почты", () => {
    it("Корректная электронная почта", () => {
        expect(validateEmail("student@mail.com")).toBe(true);
    });

    it("Некорректная электронная почта", () => {
        expect(validateEmail("student")).toBe(false);
    });

    it("Пустая электронная почта", () => {
        expect(validateEmail("")).toBe(false);
    });

    it("Почта с пробелами", () => {
        expect(validateEmail("student @mail.com")).toBe(false);
    });
});

describe("Проверка пароля", () => {
    it("Корректный пароль", () => {
        expect(validatePassword("Student123")).toBe(true);
    });

    it("Слишком короткий пароль", () => {
        expect(validatePassword("123")).toBe(false);
    });

    it("Пустой пароль", () => {
        expect(validatePassword("")).toBe(false);
    });

    it("Пароль из восьми символов", () => {
        expect(validatePassword("12345678")).toBe(true);
    });
});
