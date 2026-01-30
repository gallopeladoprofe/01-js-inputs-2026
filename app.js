document.addEventListener('DOMContentLoaded', function() {

   /* const persona1 = new Persona("Rosita", 18, "astronauta");
   const persona2 = new Persona("Braulio", 108, "nunca trabaja");
   console.log({persona1, persona2}); */
   const btnGuardar = document.getElementById('btn-guardar');
   const btnRecuperar = document.getElementById('btn-recuperar');
   /*
    <input type="text" id="txt-nombre">
    <input type="number" id="txt-edad">
    <input type="text" id="txt-ocupacion">
   */
  const txtNombre = document.getElementById('txt-nombre');
  const txtEdad = document.getElementById('txt-edad');
  const txtOcupacion = document.getElementById('txt-ocupacion');

  btnGuardar.addEventListener('click', function(){

    // JSON
    /* const persona = {
        Nombre: txtNombre.value,
        Edad: txtEdad.value,
        Ocupacion: txtOcupacion.value
    }

    console.log(persona); */

    const persona1 = new Persona(txtNombre.value, txtEdad.value, txtOcupacion.value);
    console.log(persona1);

    // guardar en el navegador
    localStorage.setItem('persona1', JSON.stringify(persona1));

  });

  btnRecuperar.addEventListener('click', function() {
    const persona = JSON.parse(localStorage.getItem('persona1'));
    console.log(persona);

    if(persona) {
        txtNombre.value = persona.nombre;
        txtEdad.value = persona.edad;
        txtOcupacion.value = persona.ocupacion;
    }
  });


});

class Persona {
  // El constructor inicializa las propiedades de la instancia
  constructor(nombre, edad, ocupacion) {
    this.nombre = nombre;
    this.edad = edad;
    this.ocupacion = ocupacion;
  }

  // Un método para que la persona se presente
  saludar() {
    return `Hola, mi nombre es ${this.nombre}, tengo ${this.edad} años y soy ${this.ocupacion}.`;
  }

  // Un método para celebrar cumpleaños
  cumplirAnios() {
    this.edad += 1;
    return `¡Feliz cumpleaños! Ahora tengo ${this.edad} años.`;
  }
}

// Ejemplo de uso:
//const usuario = new Persona("Ana García", 28, "Desarrolladora");

//console.log(usuario.saludar()); 
// Salida: "Hola, mi nombre es Ana García, tengo 28 años y soy Desarrolladora."

//console.log(usuario.cumplirAnios()); 
// Salida: "¡Feliz cumpleaños! Ahora tengo 29 años."