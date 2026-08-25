class ContaBancaria {
constructor(titular, saldo, agencia){
this.titular = titular;
this.saldo = saldo;
this.agencia = agencia;
}
consultarSaldo(){
console.log(`Titular: ${this.titular}`);
console.log(`Saldo: R$${this.saldo}`);
console.log(`Agência: ${this.agencia}`);
}
}
var conta1 = new ContaBancaria("Ronaldo", 1500, "123");
conta1.consultarSaldo();