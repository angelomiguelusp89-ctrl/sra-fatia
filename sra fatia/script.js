// ================================
// SENHORA FATIA
// JavaScript Profissional
// ================================

// Cabeçalho muda ao rolar a página
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        header.style.background = "#111";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    }else{
        header.style.background = "rgba(0,0,0,.75)";
        header.style.boxShadow = "none";
    }

});

// Animação das seções
const sections = document.querySelectorAll("section");

const revelar = () => {

    const topo = window.innerHeight * 0.85;

    sections.forEach(sec => {

        const posicao = sec.getBoundingClientRect().top;

        if(posicao < topo){

            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";

        }

    });

};

// Estado inicial das seções
sections.forEach(sec => {

    sec.style.opacity = "0";
    sec.style.transform = "translateY(60px)";
    sec.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revelar);
window.addEventListener("load", revelar);

// Botão voltar ao topo
const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "⬆";

botaoTopo.style.position = "fixed";
botaoTopo.style.bottom = "25px";
botaoTopo.style.right = "25px";
botaoTopo.style.width = "55px";
botaoTopo.style.height = "55px";
botaoTopo.style.border = "none";
botaoTopo.style.borderRadius = "50%";
botaoTopo.style.background = "#d62828";
botaoTopo.style.color = "#fff";
botaoTopo.style.fontSize = "22px";
botaoTopo.style.cursor = "pointer";
botaoTopo.style.display = "none";
botaoTopo.style.zIndex = "1000";
botaoTopo.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
botaoTopo.style.transition = ".3s";

document.body.appendChild(botaoTopo);

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 400){

        botaoTopo.style.display = "block";

    }else{

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// Efeito ao passar o mouse nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform = "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "translateY(0) scale(1)";

    });

});

// Mensagem do botão "Peça Agora"
const pedido = document.querySelector(".pedido");

if(pedido){

    pedido.addEventListener("click",(e)=>{

        e.preventDefault();

        alert("Em breve o sistema de pedidos online estará disponível!");

    });

}

// Formulário
const formulario = document.querySelector("form");

if(formulario){

    formulario.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");

        formulario.reset();

    });

}

// Ano automático no rodapé
const footer = document.querySelector("footer p:last-child");

if(footer){

    footer.innerHTML =
    `© ${new Date().getFullYear()} Senhora Fatia - Todos os direitos reservados.`;

}

console.log("Site Senhora Fatia carregado com sucesso!");