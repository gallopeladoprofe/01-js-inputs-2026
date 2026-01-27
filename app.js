document.addEventListener('DOMContentLoaded', function() {

    const btnAgregar = document.getElementById('btn-agregar');
    const btnModificar = document.getElementById('btn-modificar');
    const btnEliminar = document.getElementById('btn-eliminar');

    const txtSabores = document.getElementsByName('txt-sabores');
    const checkSaboresVainilla = document.getElementById('check-sabores-vainilla');

    const txtFecha = document.getElementById('txt-fecha');

    btnAgregar.addEventListener('click', function() {
        console.log('Hiciste click en Agregar');
    });

    checkSaboresVainilla.addEventListener('click', function() {
        console.log('Hiciste click en Vainilla');
    });

    txtFecha.addEventListener('blur', function(e) {
        console.log(e.target.value);
    });

    console.log(txtSabores);

    let variable = function(){};
    let variable2 = () => {};

});