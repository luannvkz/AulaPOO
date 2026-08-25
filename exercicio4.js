class Aluno {
constructor(nome, idade, matricula){
this.nome = nome;
this.idade = idade;
this.matricula = matricula;
}
apresentar(){
console.log(`Nome: ${this.nome}`);
console.log(`Idade: ${this.idade} anos`);
console.log(`Matrícula: ${this.matricula}`);
}
}
var alunos = [
new Aluno("Ronaldo", 29, "1"),
new Aluno("Carlos", 25, "2"),
new Aluno("João", 32, "3")
];

alunos.forEach(aluno => aluno.apresentar());