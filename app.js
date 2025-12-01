alert("Bienvenido a mi billetera digital");

let nombre = prompt("¿Cual es tu nombre?");
alert(`Bienvenido ${nombre} a tu billetera digital`);

const billetera = [];

function Operacion(descripcion, monto, tipo) {
   this.descripcion = descripcion;
   this.monto = monto;
   this.tipo = tipo;
}

Operacion.prototype.mostrar = function () {
   return `${this.tipo.toUpperCase()} - ${this.descripcion}: ${this.monto}`;
};

// Objetos prototipo base
const IngresoBase = { categoria: "ingreso" };
const EgresoBase = { categoria: "retiro" };

let opcion = prompt(`¿Cual es la operacion que vas a realizar?
   1- Ingresar dinero
   2- Retirar dinero
   3- Sumar todos los ingresos
   4- Ver historial de operaciones
   5- Ver balance general
   0- Salir
`);

while (opcion !== "0") {

   if (opcion == "1") operacionBilletera("ingreso");
   if (opcion == "2") operacionBilletera("retiro");

   if (opcion == "3") {
      const billeteraIngresos = billetera.filter(el => el.tipo === "ingreso");
      const totalIngresos = billeteraIngresos.reduce((acum, el) => acum + el.monto, 0);
      alert(`El total de ingresos es: $${totalIngresos}`);
   }

   // HU 4: HISTORIAL COMPLETO //
   if (opcion == "4") {
      if (billetera.length === 0) {
         alert("No hay operaciones registradas.");
      } else {
         const historial = billetera
            .map(op => op.mostrar())
            .join("\n");

         alert("Historial de operaciones:\n\n" + historial);
      }
   }

   // HU 5: BALANCE GENERAL //
   if (opcion == "5") {
      const ingresos = billetera.filter(op => op.tipo === "ingreso")
                                .reduce((sum, op) => sum + op.monto, 0);

      const retiros = billetera.filter(op => op.tipo === "retiro")
                               .reduce((sum, op) => sum + op.monto, 0);

      const balance = ingresos - retiros;

      alert(`Balance general:
Total ingresos: ${ingresos}
Total retiros: ${retiros}
-------------------------
Balance total: ${balance}`);
   }

   opcion = prompt(`¿Cual es la operacion que vas a realizar?
   1- Ingresar dinero
   2- Retirar dinero
   3- Sumar todos los ingresos
   4- Ver historial de operaciones
   5- Ver balance general
   0- Salir
`);
}

alert("Gracias por usar la billetera digital");


// ------------------- FUNCIÓN PRINCIPAL -------------------
function operacionBilletera(tipoOperacion) {

   let descripcion = prompt("¿Cual es la descripcion de la operacion?").trim();
   if (descripcion.length == 0) {
      alert("Descripcion invalida");
      return;
   }

   let monto = Number(prompt("¿Cual es el monto de la operacion?"));
   if (monto <= 0) {
      alert("Monto invalido");
      return;
   }

   // Crear objetos Ingreso y Egreso con Object.create()
   let base = tipoOperacion === "ingreso" ? IngresoBase : EgresoBase;
   const obj = Object.create(base);

   // Crear operación usando constructor
   const operacion = new Operacion(descripcion, monto, tipoOperacion);

   // Validar instancia del constructor
   if (!(operacion instanceof Operacion)) {
      alert("Error creando la operación.");
      return;
   }

   billetera.push(operacion);
   alert("Operacion realizada correctamente");
}
