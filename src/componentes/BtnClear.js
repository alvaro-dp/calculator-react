import React from "react";
import './hojas-de-estilo/BtnClear.css'

const BotonClear = (props) => (
    <div className="btn-clear" 
    onClick={props.manejarClear}>  {/*Agignamos la funcion manejarClear que devuelve una cadena vacia */}
        {props.children}
    </div>
)

export default BotonClear; 