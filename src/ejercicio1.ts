class CuentaBancaria {
  // Atributo privado
  private saldo: number;

  constructor(saldoInicial: number) {
    // Se asigna el saldo inicial
    this.saldo = saldoInicial;
  }

  // Método para depositar dinero
  depositar(monto: number): void {
    this.saldo += monto;
  }

  // Método para mostrar el saldo sin exponer el atributo
  mostrarSaldo(): number {
    return this.saldo;
  }
}

// Ejemplo de uso
const cuenta = new CuentaBancaria(100);
cuenta.depositar(50);
console.log("Saldo actual:", cuenta.mostrarSaldo());
