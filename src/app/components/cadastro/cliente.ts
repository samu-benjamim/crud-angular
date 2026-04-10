import { v7 as uuid } from 'uuid'


export class Cliente {
    id?:string;
    nome?: string;
    cpf?: string;
    dataNacimento?: string;
    email?: string;

    static newCliente(){
        const cliente = new Cliente();
        cliente.id = uuid();

        return cliente;
    }
}