import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ IMPORTANTE
import { CharacterMain } from '../interfaces/character.interface';
import { CharacterService } from '../../service/character.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'character',
  standalone: true, // ✅ NECESARIO si usas imports aquí
  imports: [CommonModule], // ✅ AQUÍ ESTÁ LA CLAVE
  templateUrl: './character.html',
  styleUrls: ['./character.css']
})
export class Character implements OnInit, OnDestroy {

  public listadePersonajes: CharacterMain.Character[] = [];
  private subcription?: Subscription;

  constructor(public service: CharacterService) { }

  ngOnInit(): void {
    this.subcription = this.service.obtenerPersonajes().subscribe({
      next: (value: CharacterMain.CharacterResponse) => {
        this.listadePersonajes = value.results;
      },
      error: (err) => console.log(err)
    });
  }

  ngOnDestroy(): void {
    this.subcription?.unsubscribe();
  }

  trackById(index: number, item: CharacterMain.Character) {
    return item.id;
  }

  getBadgeStyle(status: string): any {
    const styles: Record<string, any> = {
      Alive: { 'background-color': '#1a3d12', color: '#7ec85a' },
      Dead: { 'background-color': '#3d1212', color: '#c85a5a' },
      unknown: { 'background-color': '#2a2a2a', color: '#888' },
    };
    return styles[status] ?? styles['unknown'];
  }
}