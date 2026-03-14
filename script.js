/**
 * LÓGICA DE NEGOCIO (Encapsulada en funciones con return)
 */

// 1. Función para calcular el costo total del viaje
function calcularCostoTotal(transporte, alojamiento, comida, actividades, dias) {
    const total = transporte + (alojamiento * dias) + (comida * dias) + (actividades * dias);
    return total;
}

// 2. Función para obtener la diferencia presupuestaria
function calcularDiferencia(presupuesto, costoTotal) {
    return presupuesto - costoTotal;
}

// 3. Función para determinar la categoría según gasto diario promedio
function obtenerCategoria(costoTotal, transporte, dias) {
    const gastoDiario = (costoTotal - transporte) / dias;
    
    if (gastoDiario < 100000) return 'eco';
    if (gastoDiario <= 300000) return 'mod';
    return 'lux';
}

// 4. Función de validación de campos
function validarCampos(datos) {
    // Verifica que no haya campos vacíos o destinos sin texto
    if (!datos.destino.trim()) return "Debes ingresar un destino.";
    if (datos.dias <= 0) return "La duración debe ser mayor a 0 días.";
    
    // Verifica que todos los números sean válidos y no negativos
    const valoresNumericos = [datos.presupuesto, datos.transporte, datos.alojamiento, datos.comida, datos.actividades];
    if (valoresNumericos.some(val => isNaN(val) || val < 0)) {
        return "Por favor, ingresa montos válidos (no negativos).";
    }
    
    return null; // Todo está bien
}

/**
 * CONTROLADOR DE LA INTERFAZ (Event Listeners)
 */
document.getElementById('budget-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Captura de datos en un objeto para mayor orden
    const datos = {
        destino: document.getElementById('destino').value,
        dias: parseInt(document.getElementById('duracion').value),
        presupuesto: parseFloat(document.getElementById('presupuesto-total').value),
        transporte: parseFloat(document.getElementById('transporte').value),
        alojamiento: parseFloat(document.getElementById('alojamiento').value),
        comida: parseFloat(document.getElementById('comida').value),
        actividades: parseFloat(document.getElementById('actividades').value)
    };

    // VALIDACIÓN
    const error = validarCampos(datos);
    if (error) {
        alert(error);
        return;
    }

    // PROCESAMIENTO (Usando las funciones con return)
    const costoFinal = calcularCostoTotal(datos.transporte, datos.alojamiento, datos.comida, datos.actividades, datos.dias);
    const diferenciaFinal = calcularDiferencia(datos.presupuesto, costoFinal);
    const categoriaFinal = obtenerCategoria(costoFinal, datos.transporte, datos.dias);

    // ACTUALIZACIÓN DE INTERFAZ
    actualizarInterfaz(datos.destino, costoFinal, diferenciaFinal, categoriaFinal);
});

// Función para renderizar los resultados en el DOM
function actualizarInterfaz(destino, total, diferencia, categoria) {
    const panel = document.getElementById('result-side');
    const chip = document.getElementById('status-chip');
    const displayMonto = document.getElementById('final-amount');
    
    panel.classList.remove('hidden');

    // Estado del presupuesto
    if (diferencia >= 0) {
        chip.innerText = `¡SI ALCANZA PARA ${destino.toUpperCase()}!`;
        chip.style.background = "#dcfce7"; chip.style.color = "#166534";
    } else {
        chip.innerText = `NO ALCANZA PARA ${destino.toUpperCase()}`;
        chip.style.background = "#fee2e2"; chip.style.color = "#991b1b";
    }

    displayMonto.innerText = `$${Math.abs(diferencia).toLocaleString('es-AR')}`;
    document.getElementById('total-calc').innerText = `$${total.toLocaleString('es-AR')}`;

    // Actualización visual de categorías
    document.querySelectorAll('.pill').forEach(p => {
        p.style.opacity = "0.15";
        p.style.borderColor = "transparent";
    });

    const activePill = document.querySelector(`.${categoria}`);
    activePill.style.opacity = "1";
    activePill.style.borderColor = "var(--blue-dark)";
    activePill.style.background = "white";

    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}