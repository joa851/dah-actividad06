import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Incidencia } from '../models/incidencia.model';

const STORAGE_KEY = 'incidencias';

@Injectable({ providedIn: 'root' })
export class IncidenciasService {

  async save(incidencia: Incidencia): Promise<void> {
    const incidencias = await this.getAll();
    incidencias.push(incidencia);
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(incidencias),
    });
  }

  async getAll(): Promise<Incidencia[]> {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    return value ? JSON.parse(value) : [];
  }

  async remove(id: string): Promise<void> {
    const incidencias = await this.getAll();
    const filtradas = incidencias.filter(i => i.id !== id);
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(filtradas),
    });
  }
}
