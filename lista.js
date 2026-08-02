
const input = document.getElementById("inputTarea");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");

let tareas = [];

boton.addEventListener("click", agregarTarea);

input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        agregarTarea();
    }
});
// AGREGAR 
function agregarTarea()
{
    let texto = input.value.trim();
    if(texto === ""){
        alert("Debes escribir una tarea");
        return;}
    tareas.push({
        nombre: texto,
        completada: false
    });
    input.value = "";
    input.focus();
    listarTareas();
}

// LISTAR 
function listarTareas()
{
    lista.innerHTML = "";

    for(let i = 0; i < tareas.length; i++){
        const tarea = document.createElement("article");
        tarea.classList.add("tarea");
        const nombre = document.createElement("span");
        nombre.textContent = tareas[i].nombre;
        if(tareas[i].completada){
            nombre.classList.add("completada");
        }
        const botones = document.createElement("nav");
        botones.classList.add("botones");

        // Botón  tachar
        const completar = document.createElement("i");
        completar.className = "fa-solid fa-check";
        if(tareas[i].completada){
            completar.classList.add("activo");
        }
        completar.addEventListener("click", function(){
            tareas[i].completada = !tareas[i].completada;
            listarTareas();
        });

        // Botón editar
        const editar = document.createElement("i");
        editar.className = "fa-solid fa-pen";
        editar.addEventListener("click", function(){
            let nuevoTexto = prompt("Editar tarea", tareas[i].nombre);
            if(nuevoTexto !== null && nuevoTexto.trim() !== ""){
                tareas[i].nombre = nuevoTexto;
                listarTareas();
            }

        });

        // Botón eliminar
        const eliminar = document.createElement("i");
        eliminar.className = "fa-solid fa-trash";
        eliminar.addEventListener("click", function(){
            tareas.splice(i,1);
            listarTareas();})

        botones.appendChild(completar);
        botones.appendChild(editar);
        botones.appendChild(eliminar);

        tarea.appendChild(nombre);
        tarea.appendChild(botones);

        lista.appendChild(tarea);
    }
}

listarTareas();