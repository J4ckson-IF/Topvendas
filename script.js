// Este é o script carregado pelo index.html (./script.js).
// A pasta js/ também contém outra versão, que não é carregada pela página inicial.
const botaoMenu = document.querySelector("#btn-menu");
const menu = document.querySelector(".nav");
const logoh2 = document.querySelector(".logo-h2");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("ativo");
    logo.classList.toggle("ativo");
});
