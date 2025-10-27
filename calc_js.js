var valor1 = null;
var valor2 = null;

function obtenerValores() {
    valor1 = document.getElementsByName("num1")[0].value;
    valor2 = document.getElementsByName("num2")[0].value;
}

function suma(){
    obtenerValores();
    sum = parseInt(valor1) + parseInt(valor2);
    alert("El resultado de la suma es: " + sum);
}

function resta(){
    obtenerValores();
    res = parseInt(valor1) - parseInt(valor2);
    alert("El resultado de la resta es: " + res);
}

function multi(){
    obtenerValores();
    prod = parseInt(valor1) * parseInt(valor2);
    alert("El resultado de la multiplicación es: " + prod);
}

function division(){
    obtenerValores();
    if(parseInt(valor2) === 0) {
        alert("Error: No se puede dividir entre cero");
        return;
    }
    div = parseInt(valor1) / parseInt(valor2);
    alert("El resultado de la división es: " + div);
}
