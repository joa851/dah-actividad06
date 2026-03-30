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

  private readonly ejemplos: Incidencia[] = [
    {
      id: 'ejemplo-1',
      fotoUri: 'https://placehold.co/300x200/e74c3c/white?text=Farola+rota',
      latitud: 36.8381,
      longitud: -2.4597,
      fecha: '2026-03-28T09:15:00.000Z',
    },
    {
      id: 'ejemplo-2',
      fotoUri: 'https://placehold.co/300x200/3498db/white?text=Bache+calzada',
      latitud: 36.8340,
      longitud: -2.4637,
      fecha: '2026-03-29T11:30:00.000Z',
    },
    {
      id: 'ejemplo-3',
      fotoUri: 'https://placehold.co/300x200/2ecc71/white?text=Banco+dañado',
      latitud: 36.8355,
      longitud: -2.4620,
      fecha: '2026-03-30T08:45:00.000Z',
    },
  ];

  incidencias = signal<Incidencia[]>([]);

  ionViewWillEnter(): void {
    this.cargarIncidencias();
  }

  async cargarIncidencias(): Promise<void> {
    const guardadas = await this.incidenciasService.getAll();
    this.incidencias.set([...this.ejemplos, ...guardadas]);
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
