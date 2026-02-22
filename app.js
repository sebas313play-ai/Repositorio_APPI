const API_URL = "https://dragonball-api.com/api/characters";
const contenedor = document.getElementById("contenedor");
const inputBuscador = document.getElementById("buscador");

let listaPersonajes = [];


document.addEventListener("DOMContentLoaded", cargarPersonajes);


inputBuscador.addEventListener("input", filtrarPersonajes);


async function cargarPersonajes() {
    try {
        let todos = [];

        
        for (let page = 1; page <= 5; page++) {
            const response = await fetch(`${API_URL}?page=${page}`);
            const data = await response.json();

            if (data.items) {
                todos = todos.concat(data.items);
            }
        }

        listaPersonajes = todos;
        mostrarTarjetas(listaPersonajes);

    } catch (error) {
        console.error("Error al cargar personajes:", error);
    }
}


function filtrarPersonajes() {
    const texto = inputBuscador.value.toLowerCase();

    const resultados = listaPersonajes.filter(personaje =>
        personaje.name.toLowerCase().includes(texto)
    );

    if (resultados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron personajes</p>";
    } else {
        mostrarTarjetas(resultados);
    }
}


function mostrarTarjetas(personajes) {
    contenedor.innerHTML = "";

    personajes.forEach(personaje => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        const raza = personaje.race || "Desconocida";
        const ki = personaje.ki || "No disponible";

        tarjeta.innerHTML = `
            <img src="${personaje.image || 'https://via.placeholder.com/300'}" alt="${personaje.name}">
            <h3>${personaje.name}</h3>
            <p><strong>Raza:</strong> ${raza}</p>
            <p><strong>Ki:</strong> ${ki}</p>
        `;

        tarjeta.addEventListener("click", () => {
            abrirModal(personaje);
        });

        contenedor.appendChild(tarjeta);
    });
}
