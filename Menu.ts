import readlinesync = require("readline-sync");
import { ProdutoController } from "./src/controller/ProdutoController";
import { Cafe } from "./src/model/Cafe";

export function main(){

    let produtos: ProdutoController = new ProdutoController();

    let opcao: number;
    let nome: string;
    let valor: number;
    let tipo: string;
    let id: number;
    let opcao_tipo: number;
    
    while(true){
       
        console.log("                                                             ");
        console.log("*************************************************************");
        console.log("                                                             ");
        console.log("                        DEBUG COFFEE                         ");
        console.log("                                                             ");
        console.log("*************************************************************");
        console.log("                                                             ");
        console.log("                 1 - Cadastrar produto                       ");
        console.log("                 2 - Visualizar produtos                     ");
        console.log("                 3 - Busca produto por ID                    ");
        console.log("                 4 - Atualizar produto                       ");
        console.log("                 5 - Excluir produto                         ");
        console.log("                 6 - Sair                                    ");
        console.log("                                                             ");
        console.log("*************************************************************");
        console.log("                                                             ");

        opcao = readlinesync.questionInt("\nEntre com a opcao desejada: ");
        console.log("\nVocê digitou:", opcao);

        switch (opcao){
            case 1:
                console.log("\n\nCadastrar produto\n\n");
                
                nome = readlinesync.question("Digite o nome do Produto: ");
                valor = readlinesync.questionFloat("Digite o valor do Produto (R$): ");

                console.log("Tipo do café:");
                console.log("1 - Quente");
                console.log("2 - Frio");

                opcao_tipo = readlinesync.questionInt("Escolha: ");

                tipo = opcao_tipo === 1 ? "Quente" : "Frio";

                produtos.cadastrar(
                    new Cafe(produtos.gerarId(), nome, valor, tipo)
                );
                break;

            case 2:
                console.log("\n\nLista de Produtos\n\n");
                produtos.listar_todos();
                break;

            case 3:
                console.log("\nBuscar produto\n");
                id = readlinesync.questionInt("Digite o id do produto: ");
                produtos.procurar_por_id(id);
                break;

            case 4:
                console.log("\n\nAtualizar produto\n\n");  
                id = readlinesync.questionInt("Digite o ID do produto: ");

                let busca_atualizar = produtos.buscar_no_array(id);
                if (busca_atualizar !== -1) {
                    nome = readlinesync.question("Novo nome: ");
                    valor = readlinesync.questionFloat("Novo valor: ");

                    console.log("\nTipo de cafe (1 - Quente / 2 - Frio)");
                    opcao_tipo = readlinesync.questionInt("Escolha: ");

                    while (opcao_tipo !== 1 && opcao_tipo !== 2) {
                        opcao_tipo = readlinesync.questionInt("Opção inválida! Digite 1 para Quente ou 2 para Frio: ");
                    }
                    tipo = opcao_tipo === 1 ? "Quente" : "Frio";
                
                    produtos.atualizar(new Cafe(id, nome, valor, tipo));
                } else {
                    console.log(`\nO produto com ID ${id} não foi encontrado!`);
                }
                break;

            case 5:
                console.log("\n\nExcluir produto\n\n");
                id = readlinesync.questionInt("Digite o id do produto: ");
                produtos.deletar(id);
                break;
 
            case 6:
                console.log("\nPrograma finalizado.");
                process.exit(0);

            default:
                console.log("\nOpção Inválida!\n");
                break;
        }
    }
}


function sobre(): void{
    console.log("\n**************************************************");
    console.log("Projeto Desenvolvido por: Lais Sousa");
    console.log("laiss@genstudents.org");
    console.log("github.com/lais-codes");
    console.log("\n**************************************************");
}

main();