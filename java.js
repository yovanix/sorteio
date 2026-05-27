

function generateNumber() {
     const entre = parseInt(document.getElementById("Entre").value);
    const e = parseInt(document.getElementById("e").value );

    if (Number.isNaN(entre) || Number.isNaN(e)) {
        document.getElementById("resultado").textContent = "Escribe un número válido";
        return;
    }

    const NumberRandom = Math.floor(Math.random() * (e - entre + 1)) + entre;
    document.getElementById("resultado").textContent = NumberRandom;
}

document.getElementById("sortear").addEventListener("click", generateNumber);