// Figuras Planas
function calcularCuadrado() {
  const l = parseFloat(document.getElementById("ladoCuadrado").value);
  if (isNaN(l)) return;
  const area = l * l;
  const perimetro = 4 * l;
  document.getElementById("resultadoCuadrado").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

function calcularRectangulo() {
  const base = parseFloat(document.getElementById("baseRect").value);
  const altura = parseFloat(document.getElementById("alturaRect").value);
  if (isNaN(base) || isNaN(altura)) return;
  const area = base * altura;
  const perimetro = 2 * (base + altura);
  document.getElementById("resultadoRectangulo").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

function calcularTriangulo() {
  const base = parseFloat(document.getElementById("baseTri").value);
  const altura = parseFloat(document.getElementById("alturaTri").value);
  const ladoA = parseFloat(document.getElementById("ladoA").value);
  const ladoB = parseFloat(document.getElementById("ladoB").value);
  if ([base, altura, ladoA, ladoB].some(isNaN)) return;
  const area = (base * altura) / 2;
  const perimetro = base + ladoA + ladoB;
  document.getElementById("resultadoTriangulo").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

function calcularCirculo() {
  const radio = parseFloat(document.getElementById("radioCirc").value);
  if (isNaN(radio)) return;
  const area = Math.PI * Math.pow(radio, 2);
  const perimetro = 2 * Math.PI * radio;
  document.getElementById("resultadoCirculo").innerText = `Área: ${area.toFixed(2)}, Perímetro: ${perimetro.toFixed(2)}`;
}

function calcularTrapecio() {
  const baseMayor = parseFloat(document.getElementById("baseMayor").value);
  const baseMenor = parseFloat(document.getElementById("baseMenor").value);
  const altura = parseFloat(document.getElementById("alturaTrap").value);
  const ladoA = parseFloat(document.getElementById("ladoTrapA").value);
  const ladoB = parseFloat(document.getElementById("ladoTrapB").value);
  if ([baseMayor, baseMenor, altura, ladoA, ladoB].some(isNaN)) return;
  const area = ((baseMayor + baseMenor) * altura) / 2;
  const perimetro = baseMayor + baseMenor + ladoA + ladoB;
  document.getElementById("resultadoTrapecio").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

// Figuras Sólidas
function calcularCubo() {
  const lado = parseFloat(document.getElementById("ladoCubo").value);
  if (isNaN(lado)) return;
  const volumen = Math.pow(lado, 3);
  document.getElementById("resultadoCubo").innerText = `Volumen: ${volumen}`;
}

function calcularPrisma() {
  const largo = parseFloat(document.getElementById("largoPrisma").value);
  const ancho = parseFloat(document.getElementById("anchoPrisma").value);
  const alto = parseFloat(document.getElementById("altoPrisma").value);
  if ([largo, ancho, alto].some(isNaN)) return;
  const volumen = largo * ancho * alto;
  document.getElementById("resultadoPrisma").innerText = `Volumen: ${volumen}`;
}

function calcularCilindro() {
  const radio = parseFloat(document.getElementById("radioCil").value);
  const altura = parseFloat(document.getElementById("alturaCil").value);
  if ([radio, altura].some(isNaN)) return;
  const volumen = Math.PI * Math.pow(radio, 2) * altura;
  document.getElementById("resultadoCilindro").innerText = `Volumen: ${volumen.toFixed(2)}`;
}

function calcularEsfera() {
  const radio = parseFloat(document.getElementById("radioEsfera").value);
  if (isNaN(radio)) return;
  const volumen = (4 / 3) * Math.PI * Math.pow(radio, 3);
  document.getElementById("resultadoEsfera").innerText = `Volumen: ${volumen.toFixed(2)}`;
}

function calcularCono() {
  const radio = parseFloat(document.getElementById("radioCono").value);
  const altura = parseFloat(document.getElementById("alturaCono").value);
  if ([radio, altura].some(isNaN)) return;
  const volumen = (1 / 3) * Math.PI * Math.pow(radio, 2) * altura;
  document.getElementById("resultadoCono").innerText = `Volumen: ${volumen.toFixed(2)}`;
}