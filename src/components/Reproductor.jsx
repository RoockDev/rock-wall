
import { useState, useEffect, useRef } from "react"

function Reproductor({cancionActiva}){
    const [sonando, setSonando] = useState(false)

   // useRef crea un elemento de HTML <audio> en memoria
  // Es como tener un reproductor invisible que no se resetea al renderizar
  const audioRef = useRef(new Audio());

  // esto solo se ejecuta cuando cambia la variable cancion activa
  useEffect(() => {
    if (cancionActiva && cancionActiva.file) {
        // Paramos el audio anterior si estaba sonando
        audioRef.current.pause();

        // Cargamos el archivo con la nueva cancion
        audioRef.current.src = cancionActiva.file;

        
        audioRef.current.play();
        setSonando(true);
    }
  }, [cancionActiva]);

    const manejarClick = () => {

        if (sonando) {
            audioRef.current.pause(); // se pausa el audio real
        }else{
            //solo damos play si hay cancion cargada
            if (audioRef.current.src) {
                audioRef.current.play(); // reanudar audio real
            }
        }

        //invertimos el estado del boton
        setSonando(!sonando);
    }

    return (
        <div className="reproductor-container">
            <h3>Panel de Control 🎛️</h3>
            <div className="controles">
                <button onClick={manejarClick} className={sonando ? "btn-stop" : "btn-play"}>
                    {sonando ? "PAUSE ⏸️" : "PLAY ▶️"}

                </button>
            </div>

            <p className="estado-musica">
                {cancionActiva ? (sonando ? `🔊 Sonando: ${cancionActiva.titulo}` : `⏸️ Pausado: ${cancionActiva.titulo}`) : "🔇 Haz clic en una canción"}
            </p>

        </div>
    )
}

export default Reproductor
