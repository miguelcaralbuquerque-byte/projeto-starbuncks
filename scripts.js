
let circulo = document.querySelector(".circulo");

let imagem = document.querySelector(".copo-principal");


function mudarCor(cor) {
    circulo.style.backgroundColor = cor
    console.log(cor);
}



function mudarimagem(novoSrc) {
    imagem.src = novoSrc;
    console.log(novoSrc);
}


function mudarimagem(novoSrc) {
    imagem.src = novoSrc;      
    }




    function mudarimagem(novoSrc) {
    imagem.src = novoSrc;      
    }


function abrirSite() {
  window.open('https://www.starbucks.com.br/', '_blank'); // abre em nova aba
  // ou
  // window.location.href = 'https://www.exemplo.com'; // abre na mesma aba
}