import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <h1 style="text-align: center; color: #2c3e50;">CRUD - Países e Universidades</h1>
    <div style="text-align: center; margin: 20px;">
      <a routerLink="" style="margin: 0 10px; padding: 10px 20px; background: #3498db; color: white; text-decoration: none; border-radius: 5px;">Painel</a>
      <a routerLink="/pais" style="margin: 0 10px; padding: 10px 20px; background: #9b59b6; color: white; text-decoration: none; border-radius: 5px;">Países</a>
      <a routerLink="/universidades" style="margin: 0 10px; padding: 10px 20px; background: #e67e22; color: white; text-decoration: none; border-radius: 5px;">Universidades</a>
    </div>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
