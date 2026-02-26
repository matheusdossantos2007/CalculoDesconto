let nomedoProduto = window.prompt("Digite o nome do produto");
let valordoProduto = Number(window.prompt("Digite o valor do produto"));
let percentualdesconto = Number(window.prompt("Digite o percentual de desconto"));


let valorDesconto = (Number(valordoProduto) * Number(percentualdesconto) / 100);

let valorFinalDesconto = valordoProduto * Number(percentualdesconto);

window.document.writeln(`Nome do produto: ${nomedoProduto}<br/>`);
window.document.writeln(`Valor do produto: ${valordoProduto}<br/>`);
window.document.writeln(`Percentual de desconto: ${percentualdesconto}<br/>`);
window.document.writeln(`Valor do desconto: ${valorDesconto}<br/>`);
window.document.writeln(`Valor final de desconto aplicado: ${valorFinalDesconto}<br/>`);