// ===== Simulador de Ejecución QA (v4: arrays) =====
// Ahora el ciclo de pruebas trabaja sobre una SUITE de casos guardada en un array.

// Constantes globales
const NOMBRE_APP = "Simulador de Ejecución QA";
const MINIMO_RELEASE = 90;   // % para aprobar el release
const MINIMO_REVISION = 70;  // % para pedir revisión
const MINIMO_CASOS = 1;      // la suite nunca se queda vacía

// 1) LA COLECCIÓN: el array con los casos de prueba de la suite (5 elementos)
const casosDePrueba = [
  "Login con datos válidos",
  "Login con contraseña incorrecta",
  "Registro de usuario nuevo",
  "Recuperar contraseña",
  "Agregar producto al carrito"
];


// ==================== 1. ENTRADA DE DATOS ====================

// Pide un texto y no deja avanzar si está vacío
function pedirTexto(mensaje) {
  let texto;
  do {
    texto = prompt(mensaje);
    if (texto === null || texto.trim() === "") {
      alert("Este dato no puede quedar vacío.");
    }
  } while (texto === null || texto.trim() === "");
  return texto.trim();
}

// Pide un número entero dentro de un rango
function pedirNumero(mensaje, minimo, maximo) {
  let numero;
  do {
    numero = parseInt(prompt(mensaje + " (" + minimo + " a " + maximo + ")"));
    if (isNaN(numero) || numero < minimo || numero > maximo) {
      alert("Ingresá un número válido entre " + minimo + " y " + maximo + ".");
    }
  } while (isNaN(numero) || numero < minimo || numero > maximo);
  return numero;
}

// Pide una letra que esté entre las opciones válidas (A/F/B o S/N)
function pedirOpcion(mensaje, opcionesValidas) {
  let opcion = "";
  let esValida = false;
  do {
    const respuesta = prompt(mensaje);
    opcion = "";
    if (respuesta !== null) {
      opcion = respuesta.trim().toUpperCase();
    }
    esValida = opcion.length === 1 && opcionesValidas.includes(opcion);
    if (!esValida) {
      alert("Opción inválida. Probá de nuevo.");
    }
  } while (!esValida);
  return opcion;
}

// Pide el nombre de un caso NUEVO: no deja repetir uno que ya está en la suite
// (usa includes para validar antes de operar con el dato)
function pedirCasoNuevo(mensaje, lista) {
  let nombre;
  do {
    nombre = pedirTexto(mensaje);
    if (lista.includes(nombre)) {
      alert("Ese caso ya está en la suite. Escribí otro.");
    }
  } while (lista.includes(nombre));
  return nombre;
}


// ==================== 2. PROCESAMIENTO ====================

// Función flecha: calcula un porcentaje
const calcularPorcentaje = (parte, total) => (parte / total) * 100;

// Función expresada: decide el veredicto según el porcentaje
const obtenerVeredicto = function (porcentaje, bloqueados) {
  if (porcentaje >= MINIMO_RELEASE && bloqueados === 0) {
    return "✅ Listo para release";
  } else if (porcentaje >= MINIMO_REVISION) {
    return "⚠️ Requiere revisión antes del release";
  } else {
    return "❌ No apto: reportar los bugs al equipo de desarrollo";
  }
};


// ==================== 3. SALIDA DE RESULTADOS ====================

// 5) REPORTE ITERATIVO: recorre el array con for...of y muestra cada caso
function listarCasos(lista, titulo) {
  console.log("--- " + titulo + " ---");
  let numero = 1;
  for (const caso of lista) {
    console.log("Caso " + numero + ": " + caso);
    numero++;
  }
  console.log("Total: " + lista.length + " casos");
}

// Función flecha: muestra el resultado de un caso en la consola
const mostrarResultado = (numero, nombre, estado) =>
  console.log("Caso " + numero + " (" + nombre + "): " + estado);

// Arma el resumen del ciclo y lo muestra
function mostrarResumen(tester, numeroCiclo, total, aprobados, fallidos, bloqueados) {
  const porcentaje = calcularPorcentaje(aprobados, total);
  const veredicto = obtenerVeredicto(porcentaje, bloqueados);

  const resumen = "Ciclo " + numeroCiclo + " | Tester: " + tester +
    "\nCasos ejecutados: " + total +
    "\nAprobados: " + aprobados +
    " | Fallidos: " + fallidos +
    " | Bloqueados: " + bloqueados +
    "\nPorcentaje de aprobación: " + porcentaje.toFixed(1) + "%" +
    "\nVeredicto: " + veredicto;

  console.log("--- Resumen del ciclo " + numeroCiclo + " ---");
  console.log(resumen);
  alert(resumen);
}


// ==================== 4. ARMADO DE LA SUITE (MÉTODOS DE ARRAY) ====================

// 2) MANIPULACIÓN DE EXTREMOS: push agrega al final, unshift agrega al inicio
function agregarCasos(lista) {
  const nuevoAlFinal = pedirCasoNuevo("Agregá un caso NUEVO al final de la suite:", lista);
  lista.push(nuevoAlFinal);
  console.log("Agregado al final (push): " + nuevoAlFinal);

  const prioritario = pedirCasoNuevo("Agregá un caso PRIORITARIO (entra al principio de la suite):", lista);
  lista.unshift(prioritario);
  console.log("Agregado al inicio (unshift): " + prioritario);
}

// pop elimina el último caso (el más viejo de la lista) y lo guardamos en una variable para mostrarlo
function quitarUltimoCaso(lista) {
  if (lista.length > MINIMO_CASOS) {
    const eliminado = lista.pop();
    console.log("Se ha eliminado el elemento: " + eliminado);
    alert("Se ha eliminado el elemento: " + eliminado);
  } else {
    console.log("No se elimina nada: la suite no puede tener menos de " + MINIMO_CASOS + " casos.");
  }
}

// 3) BÚSQUEDA Y VALIDACIÓN: includes dice si existe, indexOf dice dónde está
function buscarCaso(lista) {
  const buscado = pedirTexto("¿Qué caso querés buscar en la suite?\n(escribilo igual que en la lista, respetando mayúsculas)");
  if (lista.includes(buscado)) {
    const posicion = lista.indexOf(buscado);
    console.log('✅ "' + buscado + '" está en la suite, en la posición ' + posicion);
    alert('✅ "' + buscado + '" está en la suite, en la posición ' + posicion);
  } else {
    console.log('❌ "' + buscado + '" no está en la suite');
    alert('❌ "' + buscado + '" no está en la suite');
  }
}

// 4) ACTUALIZACIÓN POR ÍNDICE: splice reemplaza el caso de una posición concreta
function reemplazarCaso(lista) {
  const indice = pedirNumero("¿Qué posición querés corregir? (la primera es la 0)", 0, lista.length - 1);
  const anterior = lista[indice];
  const corregido = pedirCasoNuevo('Nuevo nombre para "' + anterior + '":', lista);
  lista.splice(indice, 1, corregido);
  console.log('Posición ' + indice + ': "' + anterior + '" se reemplazó por "' + corregido + '"');
}


// ==================== CICLO DE PRUEBAS ====================

// Ejecuta la suite completa: recorre el array con for...of y pide el resultado de cada caso
function ejecutarCiclo(tester, numeroCiclo, lista) {
  // Variables locales: solo existen dentro de esta función
  let aprobados = 0;
  let fallidos = 0;
  let bloqueados = 0;
  let numero = 1;

  console.log("=== Ciclo " + numeroCiclo + " ===");

  for (const caso of lista) {
    const resultado = pedirOpcion("Caso " + numero + " de " + lista.length + ": " + caso +
      "\nResultado: A = Aprobado | F = Fallido | B = Bloqueado", "AFB");

    switch (resultado) {
      case "A":
        aprobados++;
        mostrarResultado(numero, caso, "✅ Aprobado");
        break;
      case "F":
        fallidos++;
        mostrarResultado(numero, caso, "❌ Fallido");
        break;
      case "B":
        bloqueados++;
        mostrarResultado(numero, caso, "⛔ Bloqueado");
        break;
    }
    numero++;
  }

  mostrarResumen(tester, numeroCiclo, lista.length, aprobados, fallidos, bloqueados);
}


// ==================== PROGRAMA PRINCIPAL ====================

console.log("=== " + NOMBRE_APP + " ===");

const tester = pedirTexto("¿Cómo te llamás?");
alert("¡Hola " + tester + "! Primero vamos a armar la suite de casos de prueba.");

// Armado de la suite: la misma lista nace, cambia por los extremos, se consulta y se corrige
listarCasos(casosDePrueba, "Suite inicial");
quitarUltimoCaso(casosDePrueba);
agregarCasos(casosDePrueba);
buscarCaso(casosDePrueba);
reemplazarCaso(casosDePrueba);
listarCasos(casosDePrueba, "Suite final");

// Ejecución: se pueden hacer varios ciclos sobre la misma suite
let numeroCiclo = 0;
let continuar = "";

do {
  numeroCiclo++;
  ejecutarCiclo(tester, numeroCiclo, casosDePrueba);
  continuar = pedirOpcion("¿Querés ejecutar la suite otra vez? (S/N)", "SN");
} while (continuar === "S");

console.log("Fin de la sesión. Ciclos ejecutados: " + numeroCiclo);
alert("¡Gracias " + tester + "! Ejecutaste " + numeroCiclo + " ciclo(s) de pruebas.");
