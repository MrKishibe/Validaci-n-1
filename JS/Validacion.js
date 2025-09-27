// Conexion a elementos del formulario
const formulario = document.getElementById('form1');
const inputs = document.querySelectorAll('#form1 input, #form1 select');

// Definición de expresiones regulares
const expresionesRegulares = {
    nombre: /^[A-Za-zÀ-Ýá-ý\s]{2,25}$/,
    apellido: /^[A-Za-zÀ-Ýá-ý\s]{2,25}$/,
    usuario: /^[A-Za-z0-9\_\-]{5,25}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    telefono: /^(414|416|424|412)\d{7}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,20}$/,
    direccion: /^.{10,50}$/,
    codigoPostal: /^\d{4,5}$/
};

// Estatus de inputs
const campos = {
    nombre: false,
    apellido: false,
    usuario: false,
    email: false,
    telefono: false,
    password: false,
    confirmar: false,
    fechaNacimiento: false,
    direccion: false,
    codigoPostal: false,
    pais: false,
    estado: false,
    genero: false,
    terminos: false,
    horaRegistro: false
};

// Función para asignar clases
function AsignacionStylesInputs(estatusObtenido, idInput) {
    const input = document.getElementById(String(idInput));
    if (!input) return;

    if (estatusObtenido === true) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
    } else if (estatusObtenido === false) {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
    } else if (estatusObtenido === "Limpiado") {
        input.classList.remove('is-invalid', 'is-valid');
    }
}

// Validar con expresiones regulares
function UtilizacionExpReg(idInput, valor) {
    if (expresionesRegulares[idInput].test(valor)) {
        AsignacionStylesInputs("Limpiado", idInput);
        AsignacionStylesInputs(true, idInput);
        campos[idInput] = true;
    } else {
        AsignacionStylesInputs(false, idInput);
        campos[idInput] = false;
    }
}

// Validación personalizada
function CasosSwitch(idInput, valor) {
    switch (idInput) {
        case "confirmar":
            const password = document.getElementById("password").value;
            if (valor === password && valor !== "") {
                AsignacionStylesInputs(true, idInput);
                campos.confirmar = true;
            } else {
                AsignacionStylesInputs(false, idInput);
                campos.confirmar = false;
            }
            break;

        case "fechaNacimiento":
            const fecha = new Date(valor);
            const hoy = new Date();
            const edad = hoy.getFullYear() - fecha.getFullYear();
            const mayorEdad = edad > 18 || (edad === 18 && hoy >= new Date(fecha.getFullYear() + 18, fecha.getMonth(), fecha.getDate()));
            AsignacionStylesInputs(mayorEdad, idInput);
            campos.fechaNacimiento = mayorEdad;
            break;

        case "pais":
            const pais = document.getElementById("pais");
            const validoPais = pais.value !== "";
            AsignacionStylesInputs(validoPais, idInput);
            campos.pais = validoPais;
            break;

        case "estado":
            const validoEstado = valor.trim().length > 0;
            AsignacionStylesInputs(validoEstado, idInput);
            campos.estado = validoEstado;
            break;

        case "horaRegistro":
            const [h, m] = valor.split(":");
            const horaActual = new Date();
            const horaForm = new Date();
            horaForm.setHours(h, m);
            const validoHora = horaForm > horaActual;
            AsignacionStylesInputs(validoHora, idInput);
            campos.horaRegistro = validoHora;
            break;

        default:
            console.log("⚠ Campo sin validación especial:", idInput);
    }
}

// Validador principal
const ValidacionFormulario = (evento) => {
    const idObtenido = evento.target.id;
    const valorObtenido = evento.target.value;

    if (expresionesRegulares[idObtenido]) {
        UtilizacionExpReg(idObtenido, valorObtenido);
    } else {
        CasosSwitch(idObtenido, valorObtenido);
    }
};

// Eventos de validación
inputs.forEach((input) => {
    input.addEventListener('keyup', ValidacionFormulario);
    input.addEventListener('blur', ValidacionFormulario);
});

// Submit final
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // Validar género
    const generoSeleccionado = document.querySelector("input[name='genero']:checked");
    if (generoSeleccionado) {
        campos.genero = true;
    } else {
        campos.genero = false;
    }

    // Validar términos
    const terminos = document.getElementById("terminos");
    campos.terminos = terminos.checked;

    // Comprobación general
    const valoresCampos = Object.values(campos);
    const valido = valoresCampos.every(campo => campo === true);

    if (valido) {
        alert("Formulario enviado con éxito");
        formulario.reset();
        document.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
        Object.keys(campos).forEach(key => campos[key] = false);
    } else {
        alert("Por favor, completa correctamente todos los campos");
    }
});
