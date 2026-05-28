import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { PaisService } from '../../services/pais.service';
import { UniversidadeService } from '../../services/universidade.service';
@Component({
  selector: 'app-painel',
  standalone: true,
  template: `
    <div style="margin-top: 60px; text-align: center;">
      <div style="display: inline-block; padding: 20px; margin: 10px; background: #3498db; color: white; border-radius: 8px;">
        <h3>Total Países</h3>
        <p style="font-size: 24px;">{{ nuPaises }}</p>
      </div>
      <div style="display: inline-block; padding: 20px; margin: 10px; background: #2ecc71; color: white; border-radius: 8px;">
        <h3>Total Universidades</h3>
        <p style="font-size: 24px;">{{ nuUniversidades }}</p>
      </div>
    </div>
  `
})
export class PainelComponent implements OnInit {
  nuPaises: number = 0;
  nuUniversidades: number = 0;
  constructor(
    private paisService: PaisService,
    private universidadeService: UniversidadeService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit() {
    this.paisService.listar().subscribe({
      next: resp => {
        this.nuPaises = resp.length;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erro ao carregar países:', err)
    });
    this.universidadeService.listar().subscribe({
      next: resp => {
        this.nuUniversidades = resp.length;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erro ao carregar universidades:', err)
    });
  }
}
