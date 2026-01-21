function executar(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const operacao = document.getElementById("operacao").value;
    let resultado;

   const operacoes = {
    somar:(a,b) => a+b,
    subtrair:(a,b) => a-b,
    multiplicar:(a,b) => a*b,
    dividir:(a,b)=> {
        if (b==0){throw new Error("Divisão por zero");}
        return a/b;

    }

   }
   resultado = operacoes[operacao](num1,num2);
   alert("O resultado é "+ resultado);
    
}