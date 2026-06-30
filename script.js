function calcular(){

    const notaActual =
        parseFloat(document.getElementById("notaActual").value);

    const pesoExamen =
        parseFloat(document.getElementById("pesoExamen").value) / 100;

    const notaDeseada =
        parseFloat(document.getElementById("notaDeseada").value);

    if(
        isNaN(notaActual) ||
        isNaN(pesoExamen) ||
        isNaN(notaDeseada)
    ){
        document.getElementById("resultado").innerText =
            "Completa todos los campos";
        return;
    }

    const necesaria =
        (notaDeseada - notaActual * (1 - pesoExamen))
        / pesoExamen;

    document.getElementById("resultado").innerText =
        `Necesitas sacar un ${necesaria.toFixed(2)}`;
}