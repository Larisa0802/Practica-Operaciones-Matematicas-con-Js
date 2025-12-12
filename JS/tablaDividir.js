const mostrarTablaD = () => {
    let tablaDividir ="";
    let i = 1;
    do{
        tablaDividir += `9 ÷ ${i} = ${(9 / i).toFixed(2)}<br>`;
        i++;
    }while(i <= 10);

    document.getElementById("tablaD").innerHTML += tablaDividir;
}
