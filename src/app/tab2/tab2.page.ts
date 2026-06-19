import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page implements OnInit {
  // Array que vai guardar as frutas que vierem da API
  listaFrutas: any[] = [];

  // Injetando o serviço no construtor
  constructor(private apiService: ApiService) {}

  // Disparado quando a página é carregada
  ngOnInit() {
    this.carregarFrutas();
  }

  carregarFrutas() {
    this.apiService.getFrutas().subscribe({
      next: (dados) => {
        this.listaFrutas = dados;
        console.log('Frutas carregadas:', this.listaFrutas);
      },
      error: (erro) => {
        console.error('Erro ao buscar as frutas', erro);
      }
    });
  }
}