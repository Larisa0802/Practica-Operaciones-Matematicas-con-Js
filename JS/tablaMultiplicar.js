const mostrarTablaM = () => {

    let tablaMultiplicar = "";
    for(let i = 1; i <= 10; i++){
        tablaMultiplicar  += `7 x ${i} = ${7 * i}<br>`;
    }
     document.getElementById("tablaM").innerHTML += tablaMultiplicar;
   
}


