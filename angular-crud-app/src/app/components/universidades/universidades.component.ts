import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UniversidadeService } from '../../services/universidade.service';
import { PaisService } from '../../services/pais.service';
@Component({
  selector: 'app-universidades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Cadastrar Universidade</h2>
    <input [(ngModel)]="universidade.nome" placeholder="Nome" style="padding: 8px; margin: 5px;">
    <input [(ngModel)]="universidade.descricao" placeholder="Descrição" style="padding: 8px; margin: 5px;">
    <input [(ngModel)]="universidade.dt_fundacao" type="date" style="padding: 8px; margin: 5px;" />
    <select [(ngModel)]="universidade.pais_id" style="padding: 8px; margin: 5px;">
      <option [ngValue]="null">Selecione um país</option>
      <option *ngFor="let p of paises" [ngValue]="p.id">{{ p.nome }}</option>
    </select>
    <button (click)="salvar()" *ngIf="!universidade.id" style="padding: 8px 16px; background: #3498db; color: white; border: none; cursor: pointer;">Salvar</button>
    <button (click)="atualizar()" *ngIf="universidade.id" style="padding: 8px 16px; background: #f39c12; color: white; border: none; cursor: pointer;">Atualizar</button>
    <button (click)="cancelar()" *ngIf="universidade.id" style="padding: 8px 16px; background: #95a5a6; color: white; border: none; cursor: pointer;">Cancelar</button>
    <h3>Lista de Universidades</h3>
    <table style="width: 100%; border-collapse: collapse;">
      <tr style="background: #34495e; color: white;">
        <th style="padding: 10px;">ID</th>
        <th style="padding: 10px;">Nome</th>
        <th style="padding: 10px;">País</th>
        <th style="padding: 10px;">Ações</th>
      </tr>
      <tr *ngFor="let u of universidades" style="border-bottom: 1px solid #ddd;">
        <td style="padding: 10px;">{{ u.id }}</td>
        <td style="padding: 10px;">{{ u.nome }}</td>
        <td style="padding: 10px;">{{ u.pais?.nome }}</td>
        <td style="padding: 10px;">
          <button (click)="editar(u)" style="margin-right: 5px; padding: 5px 10px; background: #f39c12; color: white; border: none; cursor: pointer;">Editar</button>
          <button (click)="excluir(u.id)" style="padding: 5px 10px; background: #e74c3c; color: white; border: none; cursor: pointer;">Excluir</button>
        </td>
      </tr>
    </table>
  `
})
export class UniversidadesComponent implements OnInit {
  universidades: any[] = [];
  paises: any[] = [];
  universidade: any = { id: null, nome: '', descricao: '', dt_fundacao: '', pais_id: null };
  constructor(
    private universidadeService: UniversidadeService,
    private paisService: PaisService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit() {
    this.listar();
    this.paisService.listar().subscribe({
      next: data => {
        this.paises = data;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erro ao carregar países:', err)
    });
  }
  listar() {
    this.universidadeService.listar().subscribe({
      next: data => {
        this.universidades = data;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erro ao listar universidades:', err)
    });
  }
  salvar() {
    if (this.universidade.nome && this.universidade.pais_id) {
      this.universidadeService.criar(this.universidade).subscribe(() => {
        this.listar();
        this.universidade = { id: null, nome: '', descricao: '', dt_fundacao: '', pais_id: null };
      });
    }
  }
  editar(u: any) { this.universidade = { ...u }; }
  atualizar() {
    if (this.universidade.nome && this.universidade.id && this.universidade.pais_id) {
      this.universidadeService.atualizar(this.universidade, this.universidade.id).subscribe(() => {
        this.listar();
        this.universidade = { id: null, nome: '', descricao: '', dt_fundacao: '', pais_id: null };
      });
    }
  }
  cancelar() { this.universidade = { id: null, nome: '', descricao: '', dt_fundacao: '', pais_id: null }; }
  excluir(id: number) { this.universidadeService.excluir(id).subscribe(() => this.listar()); }
}
