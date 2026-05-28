import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaisService } from '../../services/pais.service';
@Component({
  selector: 'app-pais',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Cadastrar País</h2>
    <input [(ngModel)]="pais.nome" placeholder="Nome do país" style="padding: 8px; margin-right: 10px;">
    <button (click)="salvar()" *ngIf="!pais.id" style="padding: 8px 16px; background: #3498db; color: white; border: none; cursor: pointer;">Salvar</button>
    <button (click)="atualizar()" *ngIf="pais.id" style="padding: 8px 16px; background: #f39c12; color: white; border: none; cursor: pointer;">Atualizar</button>
    <button (click)="cancelar()" *ngIf="pais.id" style="padding: 8px 16px; background: #95a5a6; color: white; border: none; cursor: pointer;">Cancelar</button>
    <h3>Lista de Países</h3>
    <table style="width: 100%; border-collapse: collapse;">
      <tr style="background: #34495e; color: white;">
        <th style="padding: 10px;">ID</th>
        <th style="padding: 10px;">Nome</th>
        <th style="padding: 10px;">Ações</th>
      </tr>
      <tr *ngFor="let p of paises" style="border-bottom: 1px solid #ddd;">
        <td style="padding: 10px;">{{ p.id }}</td>
        <td style="padding: 10px;">{{ p.nome }}</td>
        <td style="padding: 10px;">
          <button (click)="editar(p)" style="margin-right: 5px; padding: 5px 10px; background: #f39c12; color: white; border: none; cursor: pointer;">Editar</button>
          <button (click)="excluir(p.id)" style="padding: 5px 10px; background: #e74c3c; color: white; border: none; cursor: pointer;">Excluir</button>
        </td>
      </tr>
    </table>
  `
})
export class PaisComponent implements OnInit {
  paises: any[] = [];
  pais: any = { id: null, nome: '' };
  constructor(
    private paisService: PaisService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit() { this.listar(); }
  listar() {
    this.paisService.listar().subscribe({
      next: data => {
        this.paises = data;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erro ao listar países:', err)
    });
  }
  salvar() {
    if (this.pais.nome) {
      this.paisService.criar(this.pais).subscribe(() => {
        this.listar();
        this.pais = { id: null, nome: '' };
      });
    }
  }
  editar(p: any) { this.pais = { ...p }; }
  atualizar() {
    if (this.pais.nome && this.pais.id) {
      this.paisService.atualizar(this.pais, this.pais.id).subscribe(() => {
        this.listar();
        this.pais = { id: null, nome: '' };
      });
    }
  }
  cancelar() { this.pais = { id: null, nome: '' }; }
  excluir(id: number) {
    this.paisService.excluir(id).subscribe(() => this.listar());
  }
}
