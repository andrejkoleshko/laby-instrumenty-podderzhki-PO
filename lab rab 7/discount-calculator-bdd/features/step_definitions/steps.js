const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

// Калькулятор скидок
class DiscountCalculator {
  constructor(price, discount) {
    this.price = price;
    this.discount = discount;
  }

  calculate() {
    const final = this.price * (1 - this.discount / 100);
    return Math.round(final);
  }
}

let calculator;
let result;

Given('цена товара составляет {int} рублей', function (price) {
  this.price = price;
});

Given('скидка составляет {int} процентов', function (discount) {
  this.discount = discount;
});

When('я вычисляю итоговую стоимость', function () {
  calculator = new DiscountCalculator(this.price, this.discount);
  result = calculator.calculate();
});

Then('итоговая цена должна быть {int} рублей', function (expected) {
  assert.strictEqual(result, expected);
});
