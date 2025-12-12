import { useState, useRef } from "react";
import "./Playlist.css"; 

import track1 from "../assets/music/track1.mp3";
import track2 from "../assets/music/track2.mp3";
import track3 from "../assets/music/track3.mp3";
import track4 from "../assets/music/track4.mp3";
import track5 from "../assets/music/track5.mp3";
import track6 from "../assets/music/track6.mp3";
import track7 from "../assets/music/track7.mp3";
import track8 from "../assets/music/track8.mp3";
import track9 from "../assets/music/track9.mp3";
import track10 from "../assets/music/track10.mp3";

function Playlist({ onSeleccionarCancion }) {
  const [canciones, setCanciones] = useState([
    { id: 1, titulo: "Hells Bells", artista: "AC/DC", file: track1 },
    { id: 2, titulo: "Shoot to Thrill", artista: "AC/DC", file: track2 },
    {
      id: 3,
      titulo: "What Do You Do for Money Honey",
      artista: "AC/DC",
      file: track3,
    },
    { id: 4, titulo: "Given the Dog a Bone", artista: "AC/DC", file: track4 },
    {
      id: 5,
      titulo: "Let Me Put My Love Into You",
      artista: "AC/DC",
      file: track5,
    },
    { id: 6, titulo: "Back in Black", artista: "AC/DC", file: track6 },
    {
      id: 7,
      titulo: "You Shook Me All Night Long",
      artista: "AC/DC",
      file: track7,
    },
    { id: 8, titulo: "Have a Drink on Me", artista: "AC/DC", file: track8 },
    { id: 9, titulo: "Shake a Leg", artista: "AC/DC", file: track9 },
    {
      id: 10,
      titulo: "Rock and Roll Ain't Noise Pollution",
      artista: "AC/DC",
      file: track10,
    },
  ]);

  // Aquí guardamos índices
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (e, index) => {
    dragItem.current = index;
    e.target.style.opacity = "0.5";
  };

  const handleDragEnter = (e, index) => {
    dragOverItem.current = index;
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = "1";

    //  Hacemos una copia de la lista
    const listaCopia = [...canciones];

    // .splice(indice, 1) elimina 1 elemento en esa posición y lo devuelve
    const cancionArrastrada = listaCopia.splice(dragItem.current, 1)[0];

    //  La metemos en la nueva posición
    // .splice(indice, 0, elemento) inserta sin borrar nada
    listaCopia.splice(dragOverItem.current, 0, cancionArrastrada);

    // Guardamos la nueva lista y limpiamos las referencias
    dragItem.current = null;
    dragOverItem.current = null;
    setCanciones(listaCopia);
  };

  return (
    <div className="playlist-container">
      <h3>Playlist 🤘 (Arrástrame)</h3>
      <div className="lista">
        {/* Recorremos el array para pintar cada canción */}
        {canciones.map((cancion, index) => (
          <div
            key={cancion.id}
            className="cancion-item"
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnter={(e) => handleDragEnter(e, index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()} // Necesario para permitir soltar
            onClick={() => onSeleccionarCancion(cancion)}
          >
            <span className="icono-drag">☰</span>
            <div className="info">
              <strong>{cancion.titulo}</strong>
              <small> - {cancion.artista}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Playlist;
