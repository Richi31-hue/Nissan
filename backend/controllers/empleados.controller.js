import { ModeloEmpleados } from "../models/empleados.model.js";
import { ModeloDesempleados } from "../models/empleados.model.js";

ModeloEmpleados.create({
    name:"Pepito",
    apepat:"Lopez",
    apemat:"Martinez",
    sueldo:23000
},
{
    name:"Vinicio",
    apepat:"Guido",
    apemat:"Martinez",
    sueldo:28000
})

ModeloDesempleados.create({
    name:"Venado",
    apepat:"Lopez",
    apemat:"Martinez",
    sueldo:15000
})

export const test = ()=>{
    console.log ("Llamando al controlador desde controller")
}