import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    procurar_por_id(id: number): void;

    listar_todos(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
}