//creamos una clase 
class Restaurante {
    //creamos un metodo para calcular el total de un producto
    calcularTotal(precio: number, cantidad: number): number {
    //total = precio*cantidad
    return precio * cantidad;
    }
    //hacemos un metodo para aplicar un descuento 
    aplicarDescuento(total: number, descuento: number): number {
        //es el total con el descuento 
        return total - (total * descuento / 100);

    }
    // por ultimo hacemos el metodo para calcular la propina 
    calcularPropina(total: number, porcentaje: number): number {
        // valor de la propina 
        return total * (porcentaje / 100);
    }
}
//prueba de codigo
//creamos una instancia 
const restaurante = new Restaurante();
//ejemplo de datos 
const precio = 30;
const cantidad = 5;
const descuento = 10;
const propinaPorcentaje = 15;
//uso de los metodos 
const total = restaurante.calcularTotal(precio, cantidad);
const totalConDescuento = restaurante.aplicarDescuento(total, descuento);
const propina = restaurante.calcularPropina(totalConDescuento, propinaPorcentaje);
const totalFinal = totalConDescuento + propina;
//mostramos el resultado en consola 
console.log("Resumen del pedido");
console.log("Total sin descuento:", total);
console.log("Total con descuento", totalConDescuento);
console.log("Propina:", propina);
console.log("Total final a pagar:", totalFinal);
