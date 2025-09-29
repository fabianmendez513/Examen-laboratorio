function header(){
    let header = document.createElement('header');
    header.className = "header";

    let titulo = document.createElement('h1');
    titulo.className = "titulo";
    titulo.innerText = "";
    header.appendChild(titulo);

    let divLogo = document.createElement('div');
    divLogo.className = "div-logo";
    divLogo.innerText = "agregar";
    header.appendChild(divLogo);

    return header;
}

export { header }