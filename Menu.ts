import readlinesync = require("readline-sync");
import { Cafe } from "./src/model/Cafe";

    type Produto = {
        nome: string
        valor: number
    }

export function main(){

    let opcao: number;
    let produtos: Cafe[] = [];
    let id = 0;
    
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
        console.log("                 3 - Atualizar produto                       ");
        console.log("                 4 - Excluir produto                         ");
        console.log("                 5 - Sair                                    ");
        console.log("                                                             ");
        console.log("*************************************************************");
        console.log("                                                             ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        console.log("\nVocê digitou:", opcao);

        if (opcao == 5){
            console.log("\nProcesso finalizado.");
            sobre();
            process.exit(0);
        }

        switch (opcao){
            case 1:
                console.log("\n\nCadastrar produto\n\n");
                
                let nome = readlinesync.question("Digite o nome do Produto: ");
                let valor = readlinesync.questionFloat("Digite o valor do Produto (R$): ");

                console.log("Tipo do café:");
                console.log("1 - Quente");
                console.log("2 - Frio");

                let opcao_tipo = readlinesync.questionInt("Escolha: ");
                let tipo: string;

                if(opcao_tipo === 1){
                    tipo = "Quente";
                } else {
                    tipo = "Frio";
                }

                id++;

                let cafe = new Cafe(id, nome, valor, tipo);

                produtos.push(cafe);
                console.log("\nProduto cadastrado com sucesso!");
                break;

            case 2:
                console.log("\n\nLista de Produtos\n\n");

                if (produtos.length === 0){
                    console.log("Nenhum produto cadastrado.");
                }
                for (let produto of produtos){
                    produto.visualizar();
                }
                break;

            case 3:
                console.log("\n\nAtualizar produto\n\n");
                
                let atualizar = readlinesync.questionInt("Digite o numero do produto: ") - 1;

                if (atualizar >= 0 && atualizar < produtos.length){
                    let nome = readlinesync.question("Digite o novo nome do produto: ");
                    let valor = readlinesync.questionFloat("Digite o novo valor do produto (R$): ")
                    let produto = produtos[atualizar];
                    if(produto){
                        produto.nome = nome;
                        produto.valor = valor;
                    }
                    console.log("\nProduto atualizado!");
                } else {
                    console.log("\nProduto não encontrado!");
                }
                break;

            case 4:
                console.log("\n\nExcluir produto\n\n");
                
                let excluir = readlinesync.questionInt("Digite o numero do produto: ") - 1;

                if (excluir >= 0 && excluir < produtos.length){
                produtos.splice(excluir, 1);
                console.log("\nProduto excluído!");
                } else {
                    console.log("\nProduto não encontrado!");
                }
                break;
 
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