const celsius = document.querySelector(".celsius-input");
const fahrenheit = document.querySelector(".fahrenheit-input");
const kelvin = document.querySelector(".kelvin-input");

celsius.addEventListener("input", (e) => {
  const cels_deg = e.target.value;
  const fahre_deg = Number(cels_deg) * (9 / 5) + 32;
  const kel_deg = Number(cels_deg) + 273.15;

  fahrenheit.value = fahre_deg.toFixed(2);
  kelvin.value = kel_deg.toFixed(2);
});

fahrenheit.addEventListener("input", (e) => {
  const fahre_deg = e.target.value;
  const cels_deg = (Number(fahre_deg) - 32) * (5 / 9);
  const kel_deg = Number(cels_deg) + 273.15;

  celsius.value = cels_deg.toFixed(2);
  kelvin.value = kel_deg.toFixed(2);
});

kelvin.addEventListener("input", (e) => {
  const kel_deg = e.target.value;
  const cels_deg = Number(kel_deg) - 273.15;
  const fahre_deg = cels_deg * (9 / 5) + 32;

  fahrenheit.value = fahre_deg.toFixed(2);
  celsius.value = cels_deg.toFixed(2);
});
