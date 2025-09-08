import leia = require('readline-sync')
export function main (){
    let opcao : number

    while(true){
        console.log("*****************************************************")        
        console.log("                                                     ");
        console.log("                   Loja de jogos PS2                 ");
        console.log("            1 - Criar jogo                           ");
        console.log("            2 - Listar todas os jogos                ");
        console.log("            3 - Buscar jogo por codigo               ");
        console.log("            4 - Atualizar dados do jogos             ");
        console.log("            5 - Apagar jogo                          ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        
        console.log("Entre com a opção desejada: ");
        opcao = leia.questionInt('')

        if (opcao === 6) {console.log("\n  \n");
            sobre();
            process.exit(0);              
        }
        switch (opcao) {
            case 1:console.log('\n\nCadastrar jogo\n\n');keyPress();break
            case 2:console.log('\n\nLista de todos os jogos');keyPress();break
            case 3:console.log('Consultar dados do jogo - por codigo\n\n');keyPress(); break
            case 4:console.log('\n\nAtualizar os jogos\n\n');keyPress();break
            case 5: console.log('\n\nApagar jogo\n\n');keyPress();break
            default: console.log('\n\nEscolha uma opcao valida');keyPress();break
        }
        }        
}
export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Pedro Emanuel");
    console.log("Generation Brasil - lionpedro30@gmail.com");
    console.log("https://github.com/pe3dru");
    console.log("*****************************************************");
}
function keyPress(): void{
    console.log("\nPressione enter para continuar...")
    leia.prompt();
}

main();