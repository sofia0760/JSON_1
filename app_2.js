const boton = document.getElementById('boton');

boton.addEventListener("click", () => {
    // Usamos fetch para pedir el archivo perfil.json
    fetch("perfil.json")

        // cuando el archivo llega, lo convertimos a un objeto con responsave.json()
        .then(response => response.json())

        // cuando los datos estan listos, ejecutamos el siguiente bloque
        .then(data => {
            console.log("Llegaron los datos con éxito");

            // Mostramos la informacion del json en consola

            console.log("nombre:", data.nombre);
            console.log("edad:", data.edad);
            console.log("profesion:", data.profesion);

            // podemos incluso usarlo para mostar un mensaje personalizado
            console.log(`hola ${data.nombre}, ¡Bienvenido al sistema!`);
        })

        // si sale algo mal (por ejemplo,no existe el archivo) mostramos el error
        .catch(error => {
            console.error("Error al cargar el json:", error);
        })

})
