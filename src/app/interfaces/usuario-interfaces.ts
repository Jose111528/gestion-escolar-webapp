// Cree estas interfaces para mantener más limpio el codigo
// Tambien para dividirlo por tipo de usuario
// La ventaja es que se pueden importar y ya no se ve feo afuera de la clase

/// Interfaz datos de usuario de maestro
export interface DatosMaestro {
    id?: number;
    first_name: string;
    last_name: string;
    email: string;
    password?: string; 
    id_trabajador: string | number;
    fecha_nacimiento: string;
    telefono: string;
    rfc: string;
    cubiculo: string;
    area_investigacion: string;
    materias_array: string[];
    campus: 'CU San Manuel' | 'CU2';
    sueldo_estimado: number;
}

/// Interfaz datos de usuario de alumno
export interface DatosAlumno {
    id?: number;
    first_name: string;
    last_name: string;
    email: string;
    password?: string;
    matricula: string;
    fecha_nacimiento: string;
    curp: string;
    rfc: string;
    edad: number;
    telefono: string;
    ocupacion: string;
    carrera: string;
    materias_array: string[];
    direccion: string;
    sexo: 'Masculino' | 'Femenino' | 'Prefiero no decirlo';
}

/// Interfaz datos de usuario de administrador
export interface DatosAdmin {
    id?: number;
    first_name: string;
    last_name: string;
    email: string;
    password?: string;
    clave_admin: string;
    telefono: string;
    rfc: string;
    edad: number;
    ocupacion: string;
    categoria: 'Tiempo Completo' | 'Medio Tiempo' | 'Hora-Clase';
    grado_academico: string;
}