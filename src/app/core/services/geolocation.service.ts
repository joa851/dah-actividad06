import { Injectable } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({ providedIn: 'root' })
export class GeolocalizacionService {

  async getLocation(): Promise<{ latitud: number; longitud: number; accuracy: number }> {
    const permission = await Geolocation.requestPermissions();
    if (permission.location !== 'granted') {
      throw new Error('Permiso de ubicación denegado');
    }

    const position = await Geolocation.getCurrentPosition();

    return {
      latitud: position.coords.latitude,
      longitud: position.coords.longitude,
      accuracy: position.coords.accuracy,
    };
  }
}
