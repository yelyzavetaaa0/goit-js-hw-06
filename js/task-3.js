class StringBuilder {
  // 1. Оголошуємо приватну властивість #value
  #value;

  // 2. Записуємо початковий рядок у приватну властивість при створенні екземпляра
  constructor(initialValue) {
    this.#value = initialValue;
  }

  // 3. Повертаємо поточне значення рядка
  getValue() {
    return this.#value;
  }

  // 4. Додаємо рядок str у кінець поточного значення
  padEnd(str) {
    this.#value += str;
  }

  // 5. Додаємо рядок str на початок поточного значення
  padStart(str) {
    this.#value = str + this.#value;
  }

  // 6. Додаємо рядок str одночасно на початок і в кінець
  padBoth(str) {
    this.#value = str + this.#value + str;
  }
}

const builder = new StringBuilder(".");
console.log(builder.getValue()); // "."

builder.padStart("^");
console.log(builder.getValue()); // "^."

builder.padEnd("^");
console.log(builder.getValue()); // "^.^"

builder.padBoth("=");
console.log(builder.getValue()); // "=^.^="
