import { Injectable } from '@angular/core';
import { Cliente } from '../../components/cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES"

  constructor() { }

  salvar(cliente: Cliente){
    const storage = this.obterStorage();
    storage.push(cliente);

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage))

  }

  obterStorage() : Cliente[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    if (repositorioClientes){
      const clientes : Cliente[] = JSON.parse(repositorioClientes);
      return clientes
    }

    const clientes : Cliente[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
    return clientes

  }

  pesquisarClientes(nomeBusca: string) : Cliente[] {

    const clientes = this.obterStorage();

    if (!nomeBusca) {
      return clientes;
    }
    
    return clientes.filter(cliente =>  cliente.nome?.indexOf(nomeBusca) !== -1)
  }

  pesquisarClientePorId(id: string) : Cliente{

    const clientes = this.obterStorage();
    const cliente = clientes.find(cliente =>  cliente.id == id )

    if (cliente){
      return cliente
    }else{
      return new Cliente
    }
    
  }
}
