const botonNo = document.getElementById("no");

botonNo.addEventListener("mouseover", function () {

    const ancho = window.innerWidth - botonNo.offsetWidth;
    const alto = window.innerHeight - botonNo.offsetHeight;

    const x = Math.random() * ancho;
    const y = Math.random() * alto;

    botonNo.style.position = "absolute";
    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

});


const botonSi = document.getElementById("si");

botonSi.addEventListener("click", function () {

    alert("❤️ ¡Sabía que dirías que sí! ❤️");

});