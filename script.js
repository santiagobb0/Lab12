const ejercicios = {
 esPar: 
 (n=parseInt(prompt("Ingresa un numero:"))) => {
     return `${n%2 === 0 ? true: false}`},

 areaRectangulo:
 (base=parseFloat(prompt("Ingrese base:")), altura=parseFloat(prompt("Ingrese altura:"))) => {
    const area=base*altura;
    return `Área del rectángulo=${area}`},

 esMultiplo:
 (a = parseInt(prompt("Ingrese el primer número:")),
    b = parseInt(prompt("Ingrese el segundo número:"))) => {
    const mensaje = a % b === 0 ? `${a} es múltiplo de ${b}`: `${a} no es múltiplo de ${b}`;
    return `${mensaje}`},

 mayorDeTres:
  (a = parseFloat(prompt("Primer número:")), b = parseFloat(prompt("Segundo número:")), c = parseFloat(prompt("Tercer número:"))) => {
    const mayor = Math.max(a, b, c);
    return `Los números son ${a}, ${b}, ${c}\nEl mayor es ${mayor}`},

 promedio:
  function(n1 = parseFloat(prompt("Nota 1:")), n2 = parseFloat(prompt("Nota 2:")), n3 = parseFloat(prompt("Nota 3:"))) {
    const prom = ((n1 + n2 + n3) / 3).toFixed(2);
    return `Notas: ${n1}, ${n2}, ${n3}\nPromedio: ${prom}`},

 convertirAMayusculas:
 function(texto = prompt("Ingrese un texto:")) {
    return `Texto original: "${texto}"\nEn mayúsculas: "${texto.toUpperCase()}"`},

 calcularDescuento:
 function(precio = parseFloat(prompt("Ingrese el precio:")), porcentaje = parseFloat(prompt("Porcentaje de descuento:"))) {
    const descuento = (precio * porcentaje) / 100;
    const total = precio-descuento;
    return `Precio: ${precio}\nDescuento: ${porcentaje}%\nTotal: ${total.toFixed(2)}`},

 saludo:
  (nombre = prompt("Ingrese su nombre:")) => `Ejercicio 10:\n¡Hola, ${nombre}!`,

 esPositivo: 
 (n = parseFloat(prompt("Ingrese un número:"))) => {
    return `El número ${n} es ${n > 0 ? "positivo" : n < 0 ? "negativo" : "cero"}`},

componerTransformaciones: () => {const mayus = texto => texto.toUpperCase();
const agregarSigno = texto => texto + "!";
    const transformar = texto => agregarSigno(mayus(texto));
    const palabra = prompt("Ingrese un texto:");
    return `Transformado: "${transformar(palabra)}"`},

 procesarTexto: () => {
    const texto = prompt("Ingrese un texto:");
    function limpiarEsp(str) {
      return str.trim().replace(/\s+/g, " ");
    }
    function contarP(str) {
      return str.split(" ").length;
    }
    const limpio = limpiarEsp(texto);
    const cantidad = contarP(limpio);
    return `Ejercicio 13:\nTexto limpio: "${limpio}"\nPalabras: ${cantidad}`},

 operacionesMatematicas: () => {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? (a / b).toFixed(2) : "Indefinido";

    const a = parseFloat(prompt("Ingrese primer número:"));
    const b = parseFloat(prompt("Ingrese segundo número:"));

    return `
    Suma: ${sumar(a, b)}
    Resta: ${restar(a, b)}
    Multiplicación: ${multiplicar(a, b)}
    División: ${dividir(a, b)}`},

 crearContador: () => {
    let valorInicial = parseInt(prompt("Ingrese valor inicial del contador:"), 10);
    const incrementar = () => ++valorInicial;
    const resetear = () => (valorInicial = 0);
    incrementar();
    resetear();
    return `Contador creado con valor inicial ${valorInicial}.\n`+"Llama a incrementar() o resetear() en la consola para probarlo"},

 acumulador: () => {
    let total = parseFloat(prompt("Ingrese valor inicial del acumulador:"));
    return (() => {
      const valorNuevo = parseFloat(prompt("Ingrese un valor para sumar:"));
      total += valorNuevo;
      return `Total acumulado: ${total}`})()},

 saludo2: (nombre = prompt("Ingrese su nombre (o deje vacío):") || "Amigo") => {
    return `Hola, ${nombre}!!!!!!!`},

 media:
  (...nums) => {
    if (nums.length === 0) {
      const entrada = prompt("Ingrese números separados por comas:");
      nums = entrada.split(",").map(Number);
    }
    const promedio = nums.reduce((a, b) => a + b, 0) / nums.length;
    return `Números: ${nums.join(", ")}\nMedia: ${promedio.toFixed(2)}`},

 mostrarDatos: 
 (nombre = prompt("Ingrese su nombre:"),edad = parseInt(prompt("Ingrese su edad:")), ...hobbies) => {
    if (hobbies.length === 0) {
      const entrada = prompt("Ingrese sus hobbies separados por comas:");
      hobbies = entrada.split(",").map(h => h.trim());
    }
    return `Nombre: ${nombre}\nEdad: ${edad}\nHobbies: ${hobbies.join(", ")}`},

 ejecutarOperacion: () => {
    const a = parseFloat(prompt("Ingrese primer número:"));
    const b = parseFloat(prompt("Ingrese segundo número:"));
    const operacion = prompt("Ingrese operación (sumar, restar, multiplicar, dividir):");
    const operaciones = {
      sumar: (x, y) => x + y,
      restar: (x, y) => x - y,
      multiplicar: (x, y) => x * y,
      dividir: (x, y) => (y !== 0 ? x / y : "Indefinido")
    };
    const fn = operaciones[operacion];
    return fn ? `Ejercicio 20:\nResultado de ${operacion}(${a}, ${b}) = ${fn(a, b)}` : "Operación inválida"},

  filtrarArreglo: () => {
    const arr = prompt("Ingrese números separados por comas:").split(",").map(Number);
    const tipo = prompt("Filtrar (pares / impares / mayores a 10):").toLowerCase();
    let callback;
    if (tipo === "pares") callback = x => x % 2 === 0;
    else if (tipo === "impares") callback = x => x % 2 !== 0;
    else if (tipo.includes("mayores")) callback = x => x > 10;
    else return "Invalido";

    const filtrado = arr.filter(callback);
    return `Original: [${arr.join(", ")}]\nFiltrado: [${filtrado.join(", ")}]`},

  descargarArchivo: () => {
    const url = prompt("Ingrese la URL del archivo:");
    const callback = () => alert(`Descarga completa de ${url}`);
    alert("Descargando...");
    setTimeout(callback, 1500);
    return `Descargando archivo de ${url}...`},

potencia: () => {
    const base = parseFloat(prompt("Ingrese la base:"));
    const exp = parseInt(prompt("Ingrese el exponente:"));
    const potenciaRec = (b, e) => (e === 0 ? 1 : b * potenciaRec(b, e - 1));
    const resultado = potenciaRec(base, exp);
    return `${base} ^ ${exp} = ${resultado}`},
    
crearSecuencia: () => {
    let inicio = parseFloat(prompt("Ingrese inicio:"));
    const paso = parseFloat(prompt("Ingrese paso:"));
    const siguiente = () => (inicio += paso);
    const veces = parseInt(prompt("¿Cuántos valores quiere generar?:"));
    let salida = [];
    for (let i = 0; i < veces; i++) salida.push(siguiente());
    return `Secuencia: ${salida.join(", ")}`;
  }
};

document.getElementById("btnEjecutar").addEventListener("click", () => {
const opcion = document.getElementById("menu").value;
  const salida = document.getElementById("resultado");

  if (!opcion) {
    salida.textContent = "Por favor selecciona un ejercicio.";
    return;
  }

  const ejecutar = ejercicios[opcion];
  salida.textContent = ejecutar ? ejecutar() : "No admite";
});
