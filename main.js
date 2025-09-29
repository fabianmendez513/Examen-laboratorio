import { header } from "./componentes/tarea/tarea.js";
import { formulario  } from "./componentes/formulario/formulario.js";

export function seccion(){

let listaTareas = localStorage.getItem ("formulario");


seccion.appendChild(header());

seccion.appendChild(formulario());

document.body.appendChild(seccion());
return seccion;
}