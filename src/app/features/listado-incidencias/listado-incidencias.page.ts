import { Component, inject, signal } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonThumbnail, IonLabel,
  IonBackButton, IonButtons, IonText,
} from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular/standalone';

import { IncidenciasService } from '../../core/services/indicencias.service';
import { Incidencia } from '../../core/models/incidencia.model';

import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-listado-incidencias',
  templateUrl: './listado-incidencias.page.html',
  styleUrls: ['./listado-incidencias.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonThumbnail, IonLabel,
    IonBackButton, IonButtons, IonText, DatePipe,
  ],
})
export class ListadoIncidenciasPage {

  private incidenciasService = inject(IncidenciasService);
  private alertController = inject(AlertController);

  incidencias = signal<Incidencia[]>([]);

  ionViewWillEnter(): void {
    this.cargarIncidencias();
  }

  async cargarIncidencias(): Promise<void> {
    const datos = await this.incidenciasService.getAll();
    this.incidencias.set(datos);
  }

  async onIncidenciaClick(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'En construcción',
      message: 'Esta funcionalidad aún no está disponible.',
      buttons: ['OK'],
    });
    await alert.present();
  }
}
