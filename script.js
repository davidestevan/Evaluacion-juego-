const tablero = document.getElementById("tablero");
const tiempoSpan = document.getElementById("tiempo");

// SOLO 2 IMÁGENES
let imagenes = [
    "img/car1.png",
    "img/car2.png"
];

// duplicar
let cartas = [...imagenes, ...imagenes];

// mezclar
cartas.sort(() => Math.random() - 0.5);

let primera = null;
let segunda = null;
let bloqueo = false;
let tiempo = 0;

// cronómetro
setInterval(() => {
    tiempo++;
    tiempoSpan.textContent = tiempo;
}, 1000);

// crear cartas
cartas.forEach((img) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.valor = img;

    carta.addEventListener("click", voltearCarta);

    tablero.appendChild(carta);
});

function voltearCarta() {
    if (bloqueo) return;
    if (this.classList.contains("volteada")) return;

    // mostrar imagen
    this.innerHTML = `<img src="${this.dataset.valor}">`;
    this.classList.add("volteada");

    if (!primera) {
        primera = this;
    } else {
        segunda = this;
        bloqueo = true;

        if (primera.dataset.valor === segunda.dataset.valor) {
            primera = null;
            segunda = null;
            bloqueo = false;
            verificarFin();
        } else {
            setTimeout(() => {
                primera.innerHTML = "";
                segunda.innerHTML = "";
                primera.classList.remove("volteada");
                segunda.classList.remove("volteada");

                primera = null;
                segunda = null;
                bloqueo = false;
            }, 1000);
        }
    }
}

function reiniciarJuego() {
    // limpiar tablero
    tablero.innerHTML = "";

    // reiniciar variables
    primera = null;
    segunda = null;
    bloqueo = false;
    tiempo = 0;
    tiempoSpan.textContent = 0;

    // volver a mezclar
    cartas = [...imagenes, ...imagenes];
    cartas.sort(() => Math.random() - 0.5);

    // crear cartas de nuevo
    cartas.forEach((img) => {
        const carta = document.createElement("div");
        carta.classList.add("carta");
        carta.dataset.valor = img;

        carta.addEventListener("click", voltearCarta);

        tablero.appendChild(carta);
    });
}

function verificarFin() {
    const todas = document.querySelectorAll(".volteada");
    if (todas.length === cartas.length) {
        alert("🎉 Ganaste en " + tiempo + " segundos");
    }
}