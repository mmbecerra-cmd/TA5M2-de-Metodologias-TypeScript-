// Definimos una clase llamada Banco
class Banco {

  // Método para depositar dinero
  depositar(saldo: number, monto: number): number {
    // Retorna el saldo actual sumado con el monto depositado
    return saldo + monto;
  }

  // Método para retirar dinero
  retirar(saldo: number, monto: number): number {
    // Si el monto que se quiere retirar es mayor al saldo disponible
    if (monto > saldo) {
      // Lanzamos un error indicando que no hay fondos suficientes
      throw new Error("Fondos insuficientes");
    }

    // Si hay suficiente dinero, se resta el monto al saldo
    return saldo - monto;
  }

  // Método para transferir dinero desde una cuenta origen
  transferir(saldoOrigen: number, monto: number): number {
    // Verificamos si el saldo es menor al monto que se quiere transferir
    if (monto > saldoOrigen) {
      // Si no alcanza el saldo, lanzamos un error
      throw new Error("No se puede transferir más del saldo disponible");
    }

    // Si hay suficiente dinero, restamos el monto y retornamos el nuevo saldo
    return saldoOrigen - monto;
  }

}
 
