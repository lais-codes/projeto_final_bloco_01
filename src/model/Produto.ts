export abstract class Produto {

    private _id: number;
    private _nome: string;
    private _valor: number;

    constructor(id: number, nome: string, valor: number){
        this._id = id;
        this._nome = nome;
        this._valor = valor;
    }

    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get valor(): number {
        return this._valor;
    }

    public set valor(valor: number) {
        this._valor = valor;
    }

    public visualizar(): void {
        console.log("\n\n*****************************************************");
        console.log("Produto:");
        console.log("\n*****************************************************");
        console.log("ID:", this._id);
        console.log("Nome:", this._nome);
        console.log("Valor: R$", this._valor.toFixed(2));
    }
}