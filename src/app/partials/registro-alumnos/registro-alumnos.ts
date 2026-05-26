import { Component, Input, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { Router, ActivatedRoute } from '@angular/router';
import { AlumnosService } from '../../services/alumnos-service';
import { NotificationService } from '../../services/tools/notification-service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registro-alumnos',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './registro-alumnos.html',
  styleUrl: './registro-alumnos.scss',
})
export class RegistroAlumnos implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  //Para contraseñas
  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  public alumno: any = {};
  public errors: any = {};
  public editar: boolean = false;
  public idUser: number = 0;

  constructor(
    private notificationService: NotificationService,
    private router: Router,
    private location: Location,
    private activatedRoute: ActivatedRoute,
    private alumnosService: AlumnosService
  ) {
  }

  ngOnInit() {
    //Primero validamos si existe un rol y un id, si es así, estamos en modo edición
    if (this.activatedRoute.snapshot.params['id'] !== undefined) {
      this.editar = true;
      //Asignamos a nuestra variable global el valor del ID que viene por la URL
      this.idUser = this.activatedRoute.snapshot.params['id'];
      //Asignamos los datos del usuario que vienen desde la vista principal con el decorador
      this.alumno = this.datos_user;
    } else {
      // Si no va a editar, entonces inicializamos el JSON para registro nuevo
      this.alumno = this.alumnosService.esquemaAlumno();
      this.alumno.rol = this.rol;
    }
  }

  // Función para marcar los checkboxes al editar
  public revisarSeleccion(nombre: string): boolean {
    if (this.alumno.materias_array) {
      let busqueda = this.alumno.materias_array.find((element: string) => element === nombre);
      if (busqueda) {
        return true;
      }
    }
    return false;
  }
  public regresar() {
    this.location.back();
  }

  public registrar() {
    //Validamos si el formulario está lleno y correcto
    this.errors = {};
    this.errors = this.alumnosService.validarAlumno(this.alumno, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }
    // Lógica para registrar un nuevo alumno
    if (this.alumno.password === this.alumno.confirmar_password) {
      this.alumnosService.registrarAlumno(this.alumno).subscribe(
        (response) => {
          // Redirigir o mostrar mensaje de éxito
          this.notificationService.success("Alumno registrado exitosamente");
          this.router.navigate(['/alumnos']);
        },
        (error) => {
          // Manejar errores de la API
          this.notificationService.error("Error al registrar alumno");
        }
      );
    } else {
      this.notificationService.error("Las contraseñas no coinciden");
      this.alumno.password = "";
      this.alumno.confirmar_password = "";
    }
  }

  public actualizar() {
    // Validación de los datos
    this.errors = {};
    this.errors = this.alumnosService.validarAlumno(this.alumno, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }
    // Llamamos a la función para actualizar al alumno, esta función se encuentra en el servicio de alumnos
    this.alumnosService.actualizarAlumno(this.alumno).subscribe({
      next: (response) => {
        this.notificationService.success("Alumno actualizado exitosamente");
        console.log(response);
        //Si se actualiza correctamente, redirigimos al login
        this.router.navigate(['/alumnos']);
      },
      error: (error) => {
        console.error("Error al actualizar alumno: ", error);
        this.notificationService.error("Error al actualizar alumno ");
      }
    });
  }

  // Arreglos para los selects y checkboxes
  public carreras: string[] = [
    'Ciencias de la Computación',
    'Ingeniería en Ciencias de la Computación',
    'Sistemas Computacionales',
    'Ingeniería en Tecnologías de la Información'
  ];

  public materias: any[] = [
    { value: 'Desarrollo Web (Angular y Node)', nombre: 'Desarrollo Web (Angular y Node)' },
    { value: 'Gestión de Proyectos de Software', nombre: 'Gestión de Proyectos de Software' },
    { value: 'Estructuras de Datos', nombre: 'Estructuras de Datos' },
    { value: 'Sensores Biométricos y Ambientales', nombre: 'Sensores Biométricos y Ambientales' },
    { value: 'Sistemas Operativos', nombre: 'Sistemas Operativos' },
    { value: 'Programación Concurrente en Java', nombre: 'Programación Concurrente en Java' },
    { value: 'Bases de Datos Relacionales', nombre: 'Bases de Datos Relacionales' },
    { value: 'Simulación de Circuitos Electrónicos', nombre: 'Simulación de Circuitos Electrónicos' },
    { value: 'Ingeniería de Software', nombre: 'Ingeniería de Software' },
    { value: 'Redes de Computadoras', nombre: 'Redes de Computadoras' }
  ];

  // Función para capturar cuando el usuario marca o desmarca una materia
  public checkboxChange(event: any) {
    // Si alumno.materias_array no existe, lo inicializamos para evitar errores
    if (!this.alumno.materias_array) {
      this.alumno.materias_array = [];
    }

    if (event.checked) {
      this.alumno.materias_array.push(event.source.value);
    } else {
      this.alumno.materias_array.forEach((materia: string, index: number) => {
        if (materia === event.source.value) {
          this.alumno.materias_array.splice(index, 1);
        }
      });
    }
  }

  //Funciones para password
  showPassword() {
    if (this.inputType_1 === 'password') {
      this.inputType_1 = 'text';
      this.hide_1 = true;
    }
    else {
      this.inputType_1 = 'password';
      this.hide_1 = false;
    }
  }

  showPwdConfirmar() {
    if (this.inputType_2 === 'password') {
      this.inputType_2 = 'text';
      this.hide_2 = true;
    }
    else {
      this.inputType_2 = 'password';
      this.hide_2 = false;
    }
  }

  //Función para detectar el cambio de fecha
  public changeFecha(event: any) {
    this.alumno.fecha_nacimiento = event.value.toISOString().split("T")[0];
  }

  public soloLetras(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    // Permitir solo letras (mayúsculas y minúsculas) y espacio
    if (
      !(charCode >= 65 && charCode <= 90) &&  // Letras mayúsculas
      !(charCode >= 97 && charCode <= 122) && // Letras minúsculas
      charCode !== 32                         // Espacio
    ) {
      event.preventDefault();
    }
  }

}
