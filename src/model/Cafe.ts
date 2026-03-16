import { Produto } from "./Produto";

export class Cafe extends Produto {

    private _tipo: string;

    constructor(id: number, nome: string, valor: number, tipo: string){
        super(id, nome, valor);
        this._tipo = tipo;
    }

    public get tipo(): string{
        return this._tipo;
    }

    public set tipo(tipo: string){
        this._tipo = tipo;
    }

    public visualizar(): void{
        super.visualizar();
        console.log("Tipo:", this._tipo);
    }
}