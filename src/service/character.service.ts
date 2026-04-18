import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CharacterMain } from '../app/interfaces/character.interface';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  private http = inject(HttpClient);
  private aPi = 'https://rickandmortyapi.com/api/character';

  public observable = new Observable<CharacterMain.Character[]>();

  obtenerPersonajes(): Observable<CharacterMain.CharacterResponse> {
    return this.http.get<CharacterMain.CharacterResponse>(this.aPi)
  }



}
