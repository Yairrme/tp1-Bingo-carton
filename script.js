let carton = []; // aquí guardamos los números del cartón

function generarCarton() {
    carton = [];

    const rangos = [
        [1, 15],   // B
        [16, 30],  // I
        [31, 45],  // N
        [46, 60],  // G
        [61, 75]   // O
    ];

    for (let col = 0; col < 5; col++) {
        let numerosColumna = [];
        while (numerosColumna.length < 5) {
            let numAleatorio = Math.floor(Math.random() * (rangos[col][1] - rangos[col][0] + 1)) + rangos[col][0];
            if (!numerosColumna.includes(numAleatorio)) {
                numerosColumna.push(numAleatorio);
            }
        }
        carton.push(numerosColumna);
    }

    carton[2][2] = "GRATIS";
}

function renderizarCarton() {
    const contenedor = document.querySelector("#bingo-card");
    contenedor.innerHTML = "";

    for (let fila = 0; fila < 5; fila++) {
        for (let col = 0; col < 5; col++) {
            const casilla = document.createElement("div");
            let valor = carton[col][fila];
            casilla.textContent = valor;

            if (valor === "GRATIS") {
                casilla.classList.add("gratis"); // gratis ya marcada
            } else {
                casilla.addEventListener("click", marcarNumero);
            }

            contenedor.appendChild(casilla);
        }
    }
}

function marcarNumero(e) {
    e.target.classList.toggle("marcado");
}

// Función para verificar si hay bingo
function verificarBingo() {
    const casillas = document.querySelectorAll("#bingo-card div");
    let marcado = [];

    // Convertimos casillas en una matriz [fila][col]
    for (let fila = 0; fila < 5; fila++) {
        marcado[fila] = [];
        for (let col = 0; col < 5; col++) {
            let index = fila * 5 + col;
            marcado[fila][col] = casillas[index].classList.contains("marcado");
        }
    }

    // Revisar horizontales
    for (let fila = 0; fila < 5; fila++) {
        if (marcado[fila].every(c => c)) {
            alert("¡Grité BINGO! (línea horizontal)");
            return;
        }
    }

    // Revisar verticales
    for (let col = 0; col < 5; col++) {
        if (marcado.every(fila => fila[col])) {
            alert("¡Grité BINGO! (línea vertical)");
            return;
        }
    }

    // Revisar diagonal principal
    if ([0,1,2,3,4].every(i => marcado[i][i])) {
        alert("¡Grité BINGO! (diagonal ↘)");
        return;
    }

    // Revisar diagonal secundaria
    if ([0,1,2,3,4].every(i => marcado[i][4 - i])) {
        alert("¡Grité BINGO! (diagonal ↙)");
        return;
    }

    alert("Aún no tienes BINGO 😢");
}

// Eventos
window.addEventListener("load", () => {
    generarCarton();
    renderizarCarton();
});

document.querySelector("#new-card").addEventListener("click", () => {
    generarCarton();
    renderizarCarton();
});

document.querySelector("#check-bingo").addEventListener("click", verificarBingo);
