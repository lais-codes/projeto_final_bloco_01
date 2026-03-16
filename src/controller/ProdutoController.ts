import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private lista_produtos: Array<Produto> = new Array<Produto>();
    private id: number = 0;

    procurar_por_id(id: number): void {

        let busca = this.buscar_no_array(id);
        if (busca !== -1){
            this.lista_produtos[busca]!.visualizar();
        } else {
            console.log("\nProduto não encontrado!");
        }
    }

    listar_todos(): void {

        if(this.lista_produtos.length === 0){
            console.log("\nNenhum produto cadastrado.");
            return;
        }
        for(let produto of this.lista_produtos){
            produto.visualizar();
        }
    }

    cadastrar(produto: Produto): void {

       try{
            this.lista_produtos.push(produto);
            console.log("\nProduto cadastrado com sucesso!");
        } catch(error){
            console.log("\nErro ao cadastrar produto!");
        }
    }

    atualizar(produto: Produto): void {

        let busca = this.buscar_no_array(produto.id);
        if (busca !== -1){
            this.lista_produtos[busca] = produto;
            console.log("Produto atualizado!");
        } else {
            console.log("Produto não encontrado!");
        }
    }

    deletar(id: number): void {

        let busca = this.buscar_no_array(id);
        if (busca !== -1){
            this.lista_produtos.splice(busca, 1);
            console.log("Produto excluído!");
        } else {
            console.log("Produto não encontrado!");
        }
    }

    public gerarId(): number {
        return ++ this.id;
    }

    public buscar_no_array(id: number): number {
    for (let i = 0; i < this.lista_produtos.length; i++) {
            if (this.lista_produtos[i]!.id === id) {
            return i;
            }
        }
    return -1;
    }
}
