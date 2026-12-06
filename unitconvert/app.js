const ctof = document.getElementById("ctof");
const ftoc = document.getElementById("ftoc");
const tempres = document.getElementById("tempres");
const tempnum = document.getElementById("tempnum");
const disnum = document.getElementById("disnum");
const disres = document.getElementById("disres");
const ktom = document.getElementById("ktom");
const mtok = document.getElementById("mtok");

function handlectof() {
    if (tempnum.value === "") {
        tempres.textContent = 'Result: ' + 'Input a number';
        return;
    }
    const num = Number(tempnum.value);
    tempres.textContent = 'Result: ' + ((num * 1.8) + 32) + '°F';
}

function handleftoc() {
    if (tempnum.value === "") {
        tempres.textContent = 'Result: ' + 'Input a number';
        return;
    }
    const num = Number(tempnum.value);
    tempres.textContent = 'Result: ' + ((num - 32) * 5 / 9) + '°C';
}

function handlemtok() {
    if (disnum.value === "") {
        disres.textContent = 'Result: ' + 'Input a number';
        return;
    }
    const num = Number(disnum.value);
    if (num == 0) {
        disres.textContent = 'Result: ' + '0';
    } else {
        disres.textContent = 'Result: ' + (num * 1.609) + 'km';
    }
}

function handlektom() {
    if (disnum.value === "") {
        disres.textContent = 'Result: ' + 'Input a number';
        return;
    }
    const num = Number(disnum.value);
    if (num == 0) {
        disres.textContent = 'Result: ' + '0';
    } else {
        disres.textContent = 'Result: ' + (num * 0.621) + 'mi';
    }
}

ctof.addEventListener("click", handlectof);
ftoc.addEventListener("click", handleftoc);
mtok.addEventListener("click", handlemtok);
ktom.addEventListener("click", handlektom);