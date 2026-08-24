const prompt = require('prompt-sync')();

const salario = Number(prompt('Qual o seu sálario? '));
const cargaHoras = Number(prompt('Quantas horas você trabalha por semana? '));

const horasMensais = cargaHoras * 4.33;
const valorHora = (salario / horasMensais);

console.log(`Você trabalha ${cargaHoras} horas por semana e ganha R$${salario}, então valor por hora é R$${valorHora.toFixed(2)}`);