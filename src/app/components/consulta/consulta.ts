import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../service/cliente/cliente';
import { Cliente } from '../cadastro/cliente'
import { Router } from '@angular/router';

@Component({
  selector: 'app-consulta',
  imports: [
    CommonModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    FlexLayoutModule,
    FormsModule
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta implements OnInit{

  listaClients: Cliente[] = [];
  colunasTable: string[] = ["id", "nome", "cpf", "dataNacimento", "email", "ações"]
  nomeBusca: string = '';

  constructor(
    private service: ClienteService,
    private router: Router
   ){}

  ngOnInit(){
    this.listaClients = this.service.pesquisarClientes('');
  }

  pesquisar(){
    this.listaClients = this.service.pesquisarClientes(this.nomeBusca);

  }

  preparaEditar(id: string){
    this.router.navigate(['/cadastro'], { queryParams: {"id":id}} )

  }

}
