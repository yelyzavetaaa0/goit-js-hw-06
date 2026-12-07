class Storage {
  // 1. Оголошуємо приватну властивість #items
  #items;

  // 2. У конструкторі приймаємо початковий масив і записуємо його в приватну властивість
  constructor(initialItems) {
    this.#items = initialItems;
  }

  // 3. Повертаємо поточний масив товарів
  getItems() {
    return this.#items;
  }

  // 4. Додаємо новий товар у кінець масиву
  addItem(newItem) {
    this.#items.push(newItem);
  }

  // 5. Видаляємо товар, залишаючи в масиві лише ті елементи, які не дорівнюють itemToRemove
  removeItem(itemToRemove) {
    this.#items = this.#items.filter((item) => item !== itemToRemove);
  }
}

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
