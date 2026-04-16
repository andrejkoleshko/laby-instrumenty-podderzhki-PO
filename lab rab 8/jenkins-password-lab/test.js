const assert = require('assert');
const app = require('./app');

// Тест 1: Проверка длины пароля
try {
    const pass = app.generatePassword(10);
    assert.strictEqual(pass.length, 10);
    console.log("Тест прошёл: длина пароля корректная (10 символов)");
} catch (e) {
    console.error("Ошибка: неправильная длина пароля");
    process.exit(1);
}

// Тест 2: Пароль не должен быть пустым
try {
    const pass = app.generatePassword(12);
    assert.ok(pass.length > 0);
    console.log("Тест прошёл: пароль не пустой");
} catch (e) {
    console.error("Ошибка: пароль пустой");
    process.exit(1);
}
