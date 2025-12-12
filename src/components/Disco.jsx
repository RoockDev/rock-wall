import portada from '../assets/portadas/ACDC-BackInBlack.png'
function Disco() {
  return (
    <div className="disco-card">
      <h2>AC/DC - Back in Black</h2>
      <img
        className="disco-img"
        src= {portada}
        alt="Portada de disco"
      />
      <p>Uno de los Albunes más icónicos de la historia del rock.</p>
    </div>
  );
}

export default Disco;
