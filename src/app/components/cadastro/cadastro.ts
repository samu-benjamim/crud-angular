import { Component, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Cliente } from './cliente';
import { ClienteService } from '../../service/cliente/cliente';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-cadastro',
  imports: [
    FlexLayoutModule, 
    MatCardModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatButtonModule,
    MatIconModule

  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})

export class Cadastro implements OnInit {
   cliente: Cliente = Cliente.newCliente();
   atualizando: boolean = false;


   constructor(
    private service: ClienteService,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((query:any) => {
      const params = query['params']
      const id = params['id']
          if (id) {
          this.atualizando=true
    }
    })
    


  }

   salvar(){
    this.service.salvar(this.cliente);
    this.cliente = Cliente.newCliente();
   }

}
