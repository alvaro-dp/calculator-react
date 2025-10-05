import React from "react";
import './hojas-de-estilo/Boton.css'
function Boton(props) {
  //funcion para ver si no es un numero, un puntp o = entonces es operador
  const esOperador = valor => {
    return isNaN(valor)&&(valor !== '.')&&(valor !== '='); 
  }

    return (
      <div className={`boton-contenedor ${esOperador(props.children)?'operador':null}`} //Si la función esOperador devuelve true (es un operador), se añade la clase operador al botón.
      onClick={() => props.manejarClic(props.children)}>
        {props.children}
      </div>
    )
}
export default Boton;