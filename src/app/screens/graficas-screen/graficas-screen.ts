import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import DatalabelsPlugin from 'chartjs-plugin-datalabels';
import { AdministradoresService } from '../../services/administradores-service';
import { NotificationService } from '../../services/tools/notification-service';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-graficas-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './graficas-screen.html',
  styleUrl: './graficas-screen.scss',
})
export class GraficasScreen implements OnInit {
  //Variables
  public total_user: any = {};

  // 1. Histograma
  lineChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [0, 0, 0], // Inicializado en 0
        label: 'Registro de usuarios',
        backgroundColor: '#F88406'
      }
    ]
  }
  lineChartOption = { responsive: false }
  lineChartPlugins = [DatalabelsPlugin];

  // 2. Barras (Ajustado para usuarios en lugar de eventos)
  barChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [0, 0, 0], // Inicializado en 0
        label: 'Registro de usuarios',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#82D3FB'
        ]
      }
    ]
  }
  barChartOption = { responsive: false }
  barChartPlugins = [DatalabelsPlugin];

  // 3. Circular
  pieChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [0, 0, 0], // Inicializado en 0
        label: 'Registro de usuarios',
        backgroundColor: [
          '#FCFF44',
          '#F1C8F2',
          '#31E731'
        ]
      }
    ]
  }
  pieChartOption = { responsive: false }
  pieChartPlugins = [DatalabelsPlugin];

  // 4. Doughnut
  doughnutChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [0, 0, 0], // Inicializado en 0
        label: 'Registro de usuarios',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#31E7E7'
        ]
      }
    ]
  }
  doughnutChartOption = { responsive: false }
  doughnutChartPlugins = [DatalabelsPlugin];

  constructor(
    private notificationService: NotificationService,
    private administradoresServices: AdministradoresService
  ) { }

  ngOnInit(): void {
    this.obtenerTotalUsers();
  }

  // Función para obtener el total de usuarios registrados
  public obtenerTotalUsers() {
    this.administradoresServices.getTotalUsuarios().subscribe(
      (response) => {
        this.total_user = response;
        console.log("Total de usuarios: ", this.total_user);

    
        const admins = this.total_user.total_admins || 0;
        const maestros = this.total_user.total_maestros || 0;
        const alumnos = this.total_user.total_alumnos || 0;

        const arregloDatos = [admins, maestros, alumnos];
        // 1. Inyectar datos en Histograma
        this.lineChartData.datasets[0].data = arregloDatos;
        this.lineChartData = { ...this.lineChartData };

        // 2. Inyectar datos en Barras
        this.barChartData.datasets[0].data = arregloDatos;
        this.barChartData = { ...this.barChartData };

        // 3. Inyectar datos en Circular
        this.pieChartData.datasets[0].data = arregloDatos;
        this.pieChartData = { ...this.pieChartData };

        // 4. Inyectar datos en Doughnut
        this.doughnutChartData.datasets[0].data = arregloDatos;
        this.doughnutChartData = { ...this.doughnutChartData };

        this.notificationService.success("Total de usuarios obtenidos correctamente");
      }, (error) => {
        this.notificationService.error("No se pudo obtener el total de usuarios");
      }
    );
  }
}