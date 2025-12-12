import { useState } from "react";
import "./App.css";
import Disco from "./components/Disco";
import Reproductor from "./components/Reproductor";
import Playlist from "./components/Playlist";

function App() {
  // Aquí guardamos la canción que el usuario ha elegido.
  
  const [cancionActual, setCancionActual] = useState(null);
  return (
    <>
      <h1>RockWall 🎸</h1>
      <div className="rock-wall-layout">
        {/* El disco */}
        <div className="zona">
          <Disco />
        </div>

        {/* La playlist interactiva */}
        <div className="zona">
         <Playlist onSeleccionarCancion={setCancionActual} />
        </div>

        <div className="zona">
          <Reproductor cancionActiva={cancionActual} />
        </div>
      </div>
    </>
  );
}

export default App;
