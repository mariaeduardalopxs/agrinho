function resposta(opcao){

    const resultado = document.getElementById("resultado");

    if(opcao === 2){

        resultado.innerHTML = "✅ Parabéns! Você acertou. A Agricultura de Precisão utiliza tecnologia para produzir mais, economizar recursos naturais e preservar o meio ambiente.";

        resultado.style.color = "green";

    }else{

        resultado.innerHTML = "❌ Resposta incorreta. A alternativa correta é: Utilizar Agricultura de Precisão.";

        resultado.style.color = "red";

    }

}
