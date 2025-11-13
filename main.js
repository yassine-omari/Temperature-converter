const input = document.querySelector('#temperature-input');
const fromUnit = document.querySelector('#from-unit');
const toUnit = document.querySelector('#to-unit');
const convertBtn = document.querySelector('.convert-btn');
const result = document.querySelector('.result');

const inputValue = input.value.trim();
const fromunitValue = fromUnit.value;
const tounitValue = toUnit.value;

function checking() {
    const inputValue = input.value.trim();
    const fromunitValue = fromUnit.value;
    const tounitValue = toUnit.value;


    if (inputValue && fromunitValue && tounitValue) {
        convertBtn.disabled = false;
    } else {
        convertBtn.disabled = true;
    }
};
input.addEventListener('input', checking);
fromUnit.addEventListener('change', checking);
toUnit.addEventListener('change', checking);

function convert() {
    const value = parseFloat(input.value.trim());
    const from = fromUnit.value.toLowerCase();
    const to = toUnit.value.toLowerCase();
    let celsius;

    // Convert FROM any unit → Celsius
    if (from === "celseus") celsius = value;
    else if (from === "fahrenheit") celsius = (value - 32) * 5/9;
    else if (from === "kelvin") celsius = value - 273.15;

    let finalValue;

    // Convert FROM Celsius → target unit
    if (to === "celseus") finalValue = celsius;
    else if (to === "fahrenheit") finalValue = celsius * 9/5 + 32;
    else if (to === "kelvin") finalValue = celsius + 273.15;

    // Display result
    result.textContent = `${value} ${fromUnit.value} = ${finalValue.toFixed(2)} ${toUnit.value}`;
}


convertBtn.addEventListener('click', convert);
