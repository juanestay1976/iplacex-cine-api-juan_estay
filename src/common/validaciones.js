import { Int32 } from 'mongodb';

export function validarTexto(valor, nombre) {
    if (typeof valor !== 'string' || valor.trim() === '') {
        throw new TypeError(`${nombre} debe ser un texto no vacío`);
    }
    return valor.trim();
}

export function validarEntero(valor, nombre) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 2147483647) {
        throw new TypeError(`${nombre} debe ser un número entero no negativo`);
    }
    return valor;
}

export function validarLista(valor, nombre) {
    if (!Array.isArray(valor) || valor.some(item => typeof item !== 'string' || !item.trim())) {
        throw new TypeError(`${nombre} debe ser una lista de textos no vacíos`);
    }
    return valor.map(item => item.trim());
}

export function crearDocumento(schema, datos) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
        throw new TypeError('El cuerpo debe ser un objeto JSON');
    }
    const documento = {};
    for (const [campo, tipo] of Object.entries(schema)) {
        if (campo === '_id') continue;
        if (tipo === String) documento[campo] = validarTexto(datos[campo], campo);
        if (tipo === Number) documento[campo] = new Int32(validarEntero(datos[campo], campo));
        if (tipo === Array) documento[campo] = validarLista(datos[campo], campo);
        if (tipo === Boolean) {
            if (typeof datos[campo] !== 'boolean') {
                throw new TypeError(`${campo} debe ser true o false`);
            }
            documento[campo] = datos[campo];
        }
    }
    return documento;
}
