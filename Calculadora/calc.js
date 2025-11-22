const botonNumeros = document.getElementsByName('data-number');
const botonOpera = document.getElementsByName('data-opera');//Si hay muchos botones (como números o operaciones) → usamos forEach para recorrerlos todos.
const botonIgual = document.getElementsByName('data-igual')[0];//[0] → saca el primer botón de la caja
const botonDelete = document.getElementsByName('data-delete')[0];
var result = document.getElementById('result');
var opeActual = '';
var opeAnterior = '';
var operacion = undefined;

// Evento para numeros
botonNumeros.forEach(function(boton){
    boton.addEventListener('click', function(){
        agregarNumero(boton.innerText);//metodo agregar numero, llamado de este metodo es ..recibe el texto del boton
        // para comprobar...alert(boton.innerText);
    })
})

// Evento para operaciones
botonOpera.forEach(function(boton){
    boton.addEventListener('click', function(){
        selectOperacion(boton.innerText);
        alert(boton.innerText);
    })
});//evento click

// Evento para igual
botonIgual.addEventListener('click', function(){
    calcular();
    actualizarDisplay();
})

/*botonDelete implementamos el evento llama a clear y luego llama actualizar display .es una función anónima (una función sin nombre) que defines en el momento.

Function() es lo que se ejecuta cuando ocurre el evento (cuando el usuario hace click).

Dentro de esa función puedes poner lo que quieras que suceda: llamar otras funciones, cambiar texto, mostrar alertas, etc.*/

// Evento para borrar
botonDelete.addEventListener('click',function(){
    clear();//clear metodo que limpia la pantalla
    actualizarDisplay();
});

// Función para seleccionar operación
function selectOperacion(op){
    if(opeActual === '') return;
    if(opeAnterior !== ''){
        calcular()
    }
    operacion = op.toString();
    opeAnterior = opeActual;
    opeActual = '';
}

// Función para calcular
function calcular(){
    var calculo;
    const anterior = parseFloat(opeAnterior);
    const actual = parseFloat(opeActual);
    if(isNaN(anterior) || isNaN(actual)) return;
    switch(operacion){
        case '+':
            calculo = anterior + actual;
            break;
        case '-':
            calculo = anterior - actual;
            break;
        case 'x':
            calculo = anterior * actual;
            break;
        case '/':
            calculo = anterior / actual;
            break;
        default:
            return;
    }
    opeActual = calculo;
    operacion = undefined;
    opeAnterior = '';
}

// Función para agregar número
function agregarNumero(num){// parametro de la funcion, num nombre inventado
    opeActual = opeActual.toString() + num.toString(); //toString es una funcion que afecta al texto para calcularlos
    actualizarDisplay();
}

// Función para limpiar
function clear(){
    opeActual = '';
    opeAnterior = '';
    operacion = undefined;
}
/* div llamado id="result", value es propiedad de los elementos <input> de HTML.

Sirve para leer o escribir lo que está dentro de un input.*/
function actualizarDisplay(){
    result.value = opeActual;
}

/*botonDelete.forEach(...)
forEach recorre cada elemento de la colección botonDelete.

function(boton)
Aquí boton es un parámetro:

Es un nombre inventado por ti.

Representa cada uno de los elementos que forEach te va entregando.*/
clear();