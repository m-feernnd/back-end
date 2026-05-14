import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { Produto } from './produto.js';

const BANCODADOS = path.join(import.meta.dirname, 'baseado.txt');

function lerDados(arquivo) {
    const dados = fs.readFileSync(arquivo, "utf-8")
        .split(/\t?\/n/);
    const produtos = []
    dados.forEach(dado => {
        produtos.push(new Produto(dado));
    });
    return produtos;
}

function rodarServidor(){
    const produtos = lerDados(BANCODADOS);
    console.log(chalk.bgBlack.blackBright('| Nome\t| Preço\t| Estoque\t|'));
    produtos.forEach(produtos => {
        console.log("|" + chalk.rgb(50, 0, 0)(`$ {produto.nome}\t`)) + "|" + chalk.rgb(100, 0, 190)(` ${produtos.preco}\t`) + "|" + chalk.rgb(180, 0, 200)(` ${produtos.estoque}\t`) + "|";
    });
}

rodarServidor();