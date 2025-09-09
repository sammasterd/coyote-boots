document.addEventListener("DOMContentLoaded", function () {
    // ==== PRESUPUESTO ====
    const form = document.getElementById("formPresupuesto");
    const producto = document.getElementById("producto");
    const extras = document.querySelectorAll('input[name="extra"]');
    const total = document.getElementById("total");

    if (form && producto && extras && total) {
        function calcularTotal() {
            let suma = parseInt(producto.value);
            extras.forEach(extra => {
                if (extra.checked) {
                    suma += parseInt(extra.value);
                }
            });
            total.textContent = suma;
        }

        producto.addEventListener("change", calcularTotal);
        extras.forEach(extra => extra.addEventListener("change", calcularTotal));

        form.addEventListener("submit", function (e) {
            const nombre = document.getElementById("nombre").value.trim();
            const apellidos = document.getElementById("apellidos").value.trim();

            if (nombre === "" || apellidos === "") {
                e.preventDefault();
                alert("Nombre y apellidos no pueden estar vacíos ni contener solo espacios.");
            }
        });
    }

    // ==== NOTICIAS ====
    const contenedor = document.getElementById("news-container");
    if (contenedor) {
        fetch("noticias.json")
            .then(response => response.json())
            .then(data => {
                if (!data?.noticias) return;
                data.noticias.forEach(noticia => {
                    const titulo = document.createElement("h3");
                    titulo.textContent = noticia.titulo;
                    const contenido = document.createElement("p");
                    contenido.textContent = noticia.contenido;
                    contenedor.appendChild(titulo);
                    contenedor.appendChild(contenido);
                });
            });
    }

    // ==== MAPA LEAFLET ====
    if (document.getElementById("map")) {
        const tienda = [37.9888759, -1.1307847];

        const map = L.map("map").setView(tienda, 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors"
        }).addTo(map);

        const markerTienda = L.marker(tienda).addTo(map)
            .bindPopup("COYOTE BOOTS")
            .openPopup();

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (position) {
                    const userCoords = [position.coords.latitude, position.coords.longitude];

                    const markerUser = L.marker(userCoords).addTo(map)
                        .bindPopup("Tu ubicación")
                        .openPopup();

                    const routeLine = L.polyline([userCoords, tienda], {
                        color: "blue",
                        weight: 4,
                        opacity: 0.7
                    }).addTo(map);

                    map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
                },
                function () {
                    alert("No se pudo obtener tu ubicación.");
                }
            );
        } else {
            alert("La geolocalización no es compatible con este navegador.");
        }
    }
});




