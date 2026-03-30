import { Component, computed, inject, signal } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonIcon, IonBackButton, IonButtons, IonText,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';

import { CamaraService } from '../../core/services/camara.service';
import { GeolocalizacionService } from '../../core/services/geolocation.service';
import { IncidenciasService } from '../../core/services/indicencias.service';
import { Incidencia } from '../../core/models/incidencia.model';

@Component({
  selector: 'app-nueva-incidencia',
  templateUrl: './nueva-incidencia.page.html',
  styleUrls: ['./nueva-incidencia.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonIcon, IonBackButton, IonButtons, IonText,
  ],
})
export class NuevaIncidenciaPage {

  private camaraService    = inject(CamaraService);
  private geoService       = inject(GeolocalizacionService);
  private incidenciasService = inject(IncidenciasService);

  fotoUri  = signal<string | null>(null);
  latitud  = signal<number | null>(null);
  longitud = signal<number | null>(null);

  fotoObtenida = computed(() => this.fotoUri() !== null);

  constructor() {
    addIcons({ cameraOutline });
  }

  async takePicture(): Promise<void> {
    const uri = await this.camaraService.takePicture();
    this.fotoUri.set(uri);

    const posicion = await this.geoService.getLocation();
    this.latitud.set(posicion.latitud);
    this.longitud.set(posicion.longitud);

    const incidencia: Incidencia = {
      id: Date.now().toString(),
      fotoUri: uri,
      latitud: posicion.latitud,
      longitud: posicion.longitud,
      fecha: new Date().toISOString(),
    };

    await this.incidenciasService.save(incidencia);
  }
}
