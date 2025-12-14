# 🌡️ Temperature Converter (Celsius / Fahrenheit / Kelvin)

A simple and interactive **Temperature Converter** built with **HTML, CSS, and Vanilla JavaScript**. The app converts temperature values instantly between **Celsius**, **Fahrenheit**, and **Kelvin** using `addEventListener` and real-time input handling.

---

## 🚀 Features

- 🔄 Real-time temperature conversion
- 🧮 Supports three units: Celsius, Fahrenheit, Kelvin
- ⚡ Instant updates on user input
- 🧼 Clean and readable JavaScript code
- 📱 Responsive and browser-friendly

---

## 🛠️ Technologies Used

- **HTML5** – Structure
- **CSS3** – Styling
- **JavaScript (ES6)** – Logic and event handling

---

## 📂 Project Structure

```
/temperature-converter
│── index.html
│── style.css
│── main.js
│── README.md
```

---

## 📜 JavaScript Logic Explanation

The application listens for `input` events on each temperature field. When the user types a value in one field, the other two fields are automatically updated based on temperature conversion formulas.

### 1️⃣ Celsius Input Listener

```js
celsius.addEventListener("input", (e) => {
  const cels_deg = e.target.value;
  const fahre_deg = Number(cels_deg) * (9 / 5) + 32;
  const kel_deg = Number(cels_deg) + 273.15;

  fahrenheit.value = fahre_deg.toFixed(2);
  kelvin.value = kel_deg.toFixed(2);
});
```

**What it does:**

- Converts Celsius to Fahrenheit and Kelvin
- Updates both fields instantly

---

### 2️⃣ Fahrenheit Input Listener

```js
fahrenheit.addEventListener("input", (e) => {
  const fahre_deg = e.target.value;
  const cels_deg = (Number(fahre_deg) - 32) * (5 / 9);
  const kel_deg = Number(cels_deg) + 273.15;

  celsius.value = cels_deg.toFixed(2);
  kelvin.value = kel_deg.toFixed(2);
});
```

**What it does:**

- Converts Fahrenheit to Celsius and Kelvin

---

### 3️⃣ Kelvin Input Listener

```js
kelvin.addEventListener("input", (e) => {
  const kel_deg = e.target.value;
  const cels_deg = Number(kel_deg) - 273.15;
  const fahre_deg = cels_deg * (9 / 5) + 32;

  fahrenheit.value = fahre_deg.toFixed(2);
  celsius.value = cels_deg.toFixed(2);
});
```

**What it does:**

- Converts Kelvin to Celsius and Fahrenheit

---

## 📐 Temperature Conversion Formulas

| From | To  | Formula                 |
| ---- | --- | ----------------------- |
| °C   | °F  | (C × 9/5) + 32          |
| °C   | K   | C + 273.15              |
| °F   | °C  | (F − 32) × 5/9          |
| °F   | K   | (F − 32) × 5/9 + 273.15 |
| K    | °C  | K − 273.15              |
| K    | °F  | (K − 273.15) × 9/5 + 32 |

---

## 📦 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/mahmoudHassan-c11/temperature-converter.git
```

2. Open `index.html` in your browser

---

## ✅ Future Improvements

- Prevent infinite loop updates
- Add reset button
- Improve UI with animations
- Support dark mode

---

## 👨‍💻 Author

Developed by **Mahmoud Hassan**  
GitHub: https://github.com/mahmoudHassan-c11

> ✏️

---

## 🛡️ Code Improvement (Prevent Infinite Updates)

To avoid unnecessary recalculations when values are updated programmatically, you can use a simple flag:

```js
let isUpdating = false;

function updateValues(callback) {
  if (isUpdating) return;
  isUpdating = true;
  callback();
  isUpdating = false;
}

celsius.addEventListener("input", (e) => {
  updateValues(() => {
    const c = Number(e.target.value);
    fahrenheit.value = ((c * 9) / 5 + 32).toFixed(2);
    kelvin.value = (c + 273.15).toFixed(2);
  });
});
```

This ensures clean and safe updates without event conflicts.

---

## 📘 Simple Explanation (Junior Friendly)

- Each input listens to the `input` event
- When the user types a number, JavaScript converts it
- The other two fields are updated automatically
- `.toFixed(2)` limits numbers to two decimal places

This project is perfect for beginners learning:

- DOM Manipulation
- Events
- JavaScript Math

---
