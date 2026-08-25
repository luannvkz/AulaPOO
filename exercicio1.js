class Pessoa {
constructor(nome, idade, profissao){
this.nome = nome;
this.idade = idade;
this.profissao = profissao;
}
apresentar(){
console.log(`Olá meu nome é ${this.nome}`);
console.log(`Tenho ${this.idade} anos`);
console.log(`Minha profissão é ${this.profissao}`);
}
}
var pessoa1 = new Pessoa("Ronaldo", 29, "Jogador");
var pessoa2 = new Pessoa("Carlos", 25, "Professor");
var pessoa3 = new Pessoa("João", 32, "Programador");

pessoa1.apresentar();
pessoa2.apresentar();
pessoa3.apresentar();