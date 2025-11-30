//creamos una clase
class Hospital {
    //hacemos un metodo que calcule la dosis segun el peso 
    calcularDosis(peso: number, mgPorKg: number): number {
        //devolvemos la dosis total
        return peso * mgPorKg
    }
    //metodo para calcular el indice de masa corporal 
    calcularIMC(peso: number, altura: number): number{
        //devolvemos el imc cakculado 
        return peso / (altura * altura);

    }
    //metodo para registrar el total de visitas
    registrarVisitas(visitasActules: number, nuevas: number): number{
        //devolvemos el total de visitas 
        return visitasActules + nuevas;
    }

}
//prueba de codigo 
//creamos una instncia de la clase
const hospital = new Hospital();
//ejemplos de datos 
const pesoPaciente = 70;
const mgPorkg = 5;
const vivitasPrevias = 3;
const visitasNuevas = 2;
const altura = 1.75;
//uso de los metodos que hemos aplicado
const dosis = hospital.calcularDosis(pesoPaciente, mgPorkg);
const inc = hospital.calcularIMC(pesoPaciente, altura);
const totalVisitas = hospital.registrarVisitas(vivitasPrevias, visitasNuevas);
//mostrar resultados en la consola 
console.log("Registro del Paciente");
console.log("Dosis total (mg):", dosis);
console.log("Indice de masa corporal (IMC):", inc.toFixed(2));
console.log("Total de vivistas registradas:", totalVisitas);