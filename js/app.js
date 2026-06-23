const RESPUESTA = document.getElementById("respuesta")

 
const corredores = ["Ana", "Luis", "María", "Pedro", "Sofía"];

const [oro, plata, bronce] = corredores
RESPUESTA.textContent = `Primer lugar ${oro}, segundo lugar ${plata} y tercer lugar ${bronce}.`

console.log(oro, plata, bronce); // Debe mostrar por consola: Ana Luis María
