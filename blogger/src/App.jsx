import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Panel  from './componentes/Panel'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <div className="boton-header ">
            
        </div>
        <div className="boton-header boton-opciones">
          <div className="botones">
              <h5>Panel</h5>
          </div>
          <div className="botones">
              <h5>Entradas</h5>
          </div>
          <div className='botones'>
            <h5>Configuracion</h5>

          </div>
            
        </div>
        <div class="boton-header inicio">
          <div class="boton-inicio">
              <h5>
                Inicio de Sesion  
              </h5>
          </div>
          
        </div>
    </header>
    <div className='contenedor-componentes'>
        <Panel />
    </div>
    
    </>
  )
}

export default App
