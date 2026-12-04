const EMPTY_MESSAGE = "Please enter a value.";

function round(value) {
    return Number(value.toFixed(2));
}

function celsiusToFahrenheit() {
    const text = document.getElementById("tempInput").value;
    const result = document.getElementById("tempResult");
    if (text.trim() === "") {
        result.textContent = EMPTY_MESSAGE;
        return;
    }
    const celsius = Number(text);
    const fahrenheit = celsius * 9 / 5 + 32;
    result.textContent = celsius + "°C = " + round(fahrenheit) + "°F";
}

function fahrenheitToCelsius() {
    const text = document.getElementById("tempInput").value;
    const result = document.getElementById("tempResult");
    if (text.trim() === "") {
        result.textContent = EMPTY_MESSAGE;
        return;
    }
    const fahrenheit = Number(text);
    const celsius = (fahrenheit - 32) * 5 / 9;
    result.textContent = fahrenheit + "°F = " + round(celsius) + "°C";
}

function kilometersToMiles() {
    const text = document.getElementById("distInput").value;
    const result = document.getElementById("distResult");
    if (text.trim() === "") {
        result.textContent = EMPTY_MESSAGE;
        return;
    }
    const km = Number(text);
    const miles = km * 0.621;
    result.textContent = km + " km = " + round(miles) + " mi";
}

function milesToKilometers() {
    const text = document.getElementById("distInput").value;
    const result = document.getElementById("distResult");
    if (text.trim() === "") {
        result.textContent = EMPTY_MESSAGE;
        return;
    }
    const miles = Number(text);
    const km = miles * 1.609;
    result.textContent = miles + " mi = " + round(km) + " km";
}

document.getElementById("cToF").addEventListener("click", celsiusToFahrenheit);
document.getElementById("fToC").addEventListener("click", fahrenheitToCelsius);
document.getElementById("kmToMi").addEventListener("click", kilometersToMiles);
document.getElementById("miToKm").addEventListener("click", milesToKilometers);
