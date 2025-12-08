//creaamos una clase 
class Auto {
    //hacemos un metodo para acelerar el auto 
    acelerar(velocidadActual: number, incremento: number): number {
        //retornamos la velocidad actual mas el incremeneto 
        return velocidadActual + incremento;
    }
    //hacemos otro metodo para frenar el auto 
    frenar(velocidadActual: number, decremento: number): number {
        //retornamos la velocidad actual menos el decremento 
        return velocidadActual - decremento;
    }
    // por ultimo hacemos un meotodo para caalculaar la velocidad promedio
    velocidadPromedio(distancia: number, tiempo: number): number {
        //retornamos la distancia dividida por el tiempo 
        return distancia /  tiempo;
    }
    // pruebs xxdd
}
//pruebas del codigo 
//creamos un nuevo objeto de la clase 
const auto = new Auto();
//declarmos una variable para la velocidad actual 
let velocidad = 50;
//llamamos al metodo acelerar y le pasamos la velocidad actual y el incremento 
velocidad = auto.acelerar(velocidad,20);
//mostramos en consola la nueva velocidad 
console.log("Velocidad despues de acelerar:", velocidad);
//llamamos al metodo frenar y pasamos la velocidad actual y el decremento 
velocidad = auto.frenar( velocidad,15);
//mostramos en consola la velocidad despues de frenar 
console.log("Velocidad despues de frenar:", velocidad);
//llamamos al metodo velocidadpromedio 
let velocidadProm = auto.velocidadPromedio(150, 2);
//mostramos en consola la velocidad promedio 
console.log("velocidaad promedio:", velocidadProm);