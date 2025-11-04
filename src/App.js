import { useState } from 'react';
import './App.css';
import Boton from './componentes/Boton';
import logoFreecodeCamp from './imagenes/logo FreecodeCamp.svg';
import Contador from './componentes/Contador';

function App() {

  let [contador, setContador] = useState(0)

  const manejarClic = () => {
    //console.log("Click")
    setContador(contador + 1);
    //console.log(`Contador: ${contador}`)
  }

   const reinicioContador = () => {
    //console.log("Reinicio")
    setContador(0);
    //console.log(`Contador: ${contador}`)
  }

  return (
    <div className='App'>
      <div className='freecodecamp-logo-contendor'>
        <img 
          className='freecodecamp-logo' 
          src={logoFreecodeCamp}
          alt='Logo de FreeCodeCamp'
          />
      </div>
      <div className='contenedor-principal'> 
        <Contador numClicks={contador} />
        <Boton 
          texto='Click'
          esBotondeClick={true}
          manejarClic={manejarClic} />
        <Boton 
          texto='Reiniciar'
          esBotondeClick={false}
          manejarClic={reinicioContador} />
      </div>
    </div>
  );
}

export default App;
