import { Routes } from '@angular/router';
import { PainelComponent } from './components/painel/painel.component';
import { PaisComponent } from './components/pais/pais.component';
import { UniversidadesComponent } from './components/universidades/universidades.component';

export const routes: Routes = [
  { path: '', component: PainelComponent },
  { path: 'pais', component: PaisComponent },
  { path: 'universidades', component: UniversidadesComponent }
];
