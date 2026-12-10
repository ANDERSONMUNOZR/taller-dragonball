const url = "https://dragonball-api.com/api/characters?limit=58";

const contenedor = document.getElementById("personajes");

fetch(url, { method: "GET" })
  .then(function (respuesta) {
    return respuesta.json();
  })
  .then(function (datos) {
    const lista = datos.items;

    for (let i = 0; i < lista.length; i++) {
      const personaje = lista[i];

      contenedor.innerHTML += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
          <div class="card">
            <img src="${personaje.image}" class="card-img-top" alt="${personaje.name}">
            <div class="card-body">
              <h5 class="card-title">${personaje.name}</h5>
              <p class="amarillo">${personaje.race} - ${personaje.gender}</p>
              <p>Ki Base:</p>
              <p class="amarillo">${personaje.ki}</p>
            </div>
          </div>
        </div>
      `;
    }
  })
  .catch(function (error) {
    console.log("Error al cargar la API:", error);
  });
