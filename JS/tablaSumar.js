const mostrarTablaS = () => {
    let tablaSumar = "";
    let i = 1;
    while(i <= 10){
        tablaSumar += `8 + ${i} = ${8 + i}<br>`;
        i++;
    }
    document.getElementById("tablaS").innerHTML += tablaSumar;
}