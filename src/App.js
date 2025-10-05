import './App.css';
import LogoVR from './imagenes/FMB2.jpeg';
import Boton from './componentes/Boton';
import Pantalla from './componentes/Pantalla';
import BtnClear  from './componentes/BtnClear';
import { useState } from 'react'; //hook de estado
import { evaluate } from 'mathjs'; //libreria de funciones matematicas de js. Se instala con 'npm install mathjs' en la consola. Abrimos un nuevo terminal PowerShell para que la app no deje de ejecutarse

function App() {

  //[valor inicial de input, funcion]
  const [input, setImput]= useState(''); 
  //toma un valor y actualiza el input concatenado con el nuevo valor(input+val)
  const agregarInput = val => {
    setImput(input+val) //concatena las cadenas de input
  }
  //funcion para el boton {=}
  const calcResultado = () => {
    input ? setImput(evaluate(input)) : alert('No hay valores para evaluar'); //alternativa si hay campos vacios
  }
  
  return (
    <div className='App'>
      <div className='logo-contenedor'>
        <img
          src={LogoVR}
          className='logo-vr'
          alt='Logo VR'
        />
      </div>
      <div className='calculadora'>
        {/*componente importado de ./componentes/Pantalla.js*/}
        <Pantalla input={input}/>  
        <div className='fila'>
          {/*componentes importados de ./componentes/Boton.js*/}
          <Boton manejarClic={agregarInput}>1</Boton>
          <Boton manejarClic={agregarInput}>2</Boton>
          <Boton manejarClic={agregarInput}>3</Boton>
          <Boton manejarClic={agregarInput}>+</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>4</Boton>
          <Boton manejarClic={agregarInput}>5</Boton>
          <Boton manejarClic={agregarInput}>6</Boton>
          <Boton manejarClic={agregarInput}>-</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>7</Boton>
          <Boton manejarClic={agregarInput}>8</Boton>
          <Boton manejarClic={agregarInput}>9</Boton>
          <Boton manejarClic={agregarInput}>*</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={calcResultado}>=</Boton>
          <Boton manejarClic={agregarInput}>0</Boton>
          <Boton manejarClic={agregarInput}>.</Boton>
          <Boton manejarClic={agregarInput}>/</Boton>
        </div>
        <div className='fila'>
          {/*componente importado de ./componentes/BtnClear.js*/}
          <BtnClear manejarClear={() => setImput('')} >Clear</BtnClear>
        </div>
        <div className='fila'></div>
        <div className='fila'></div>
        <div className='fila'></div>
      </div>
    </div>
  );
}

export default App;
