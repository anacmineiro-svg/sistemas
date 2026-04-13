const fs = require('fs');
const path = require('path');

const pasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(pasta, 'atendimentos.txt');

fs.writeFileSync( caminhoArquivo, 'Cliente: Ana | Seviço: Freelancer');
fs.appendFileSync(caminhoArquivo, '\n Cliente: Agatha| Seviço: Influencer');
fs.appendFileSync( caminhoArquivo, '\n Cliente: Rayssa | Seviço: Tiktoker');

const conteudo = fs.readFileSync (caminhoArquivo, 'utf-8')
console.log (conteudo)