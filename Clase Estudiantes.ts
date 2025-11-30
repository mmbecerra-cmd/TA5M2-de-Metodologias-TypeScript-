//creamos una clase
class Estudiante {
      //agegamos un metodo que recibe el promedio actual y la nueva nota 
      agregarNota(promedio: number, nuevaNota: number): number {
        //calculamos el promedio
        return (promedio = nuevaNota) / 2;
    }
      //hacemos otro metodo ahora para ver si el estudiante aprueba
     aprobar(nota: number, minima: number): boolean{
        //retornamos verdadero si la nota final es igual o mayor a la minima
        return nota >= minima;
    }
      //creamos el ultimo metodo que sirve para sumar nuevas faltas o las falts actuales
      calcularFaltas(faltasActuales: number, nuevas: number): number {
      //retornamos l suma de las faltas
      return faltasActuales + nuevas;
    }
}
//Prueba del codigo
//se crea un nuevo objeto de la clase
const estudiante = new Estudiante();
//declaramos una variable que sera para la nota del promedio actual
let promedio = 9;
//se llama al metodo agregarNotas y se envia el promedio actaual
promedio = estudiante.agregarNota(promedio,10);
//se muestra en consola el nuevo resultado del promedio
console.log("Nuevo promedio:", promedio);
//llamamos al metodo aprobar y pasamos la nota final y una nueva 
let aprueba = estudiante.aprobar(promedio,7);
//motramos en consola si el estudiante aprobo o no 
console.log("aprobo?:", aprueba);
//por ultimo llamamos al metodo calcularfaltas y pasamos las faltas aactuales y las nuevas 
let faltas = estudiante.calcularFaltas(3, 2);
//se muestra en consola el total de faltas
console.log("total de faltas:", faltas);