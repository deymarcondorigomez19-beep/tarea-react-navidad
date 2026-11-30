import '../Inicio.css';
import TarjetaNavidad from '../TarjetaNavidad';

function Inicio() {
  return (
    <div>
      <div className="alert alert-success border-0 shadow-sm mb-3">
        <h4 className="alert-heading fw-bold">¡Feliz Navidad y Próspero Año Nuevo!</h4>
        <p className="mb-0">
          Bienvenido a la página principal de nuestro sitio navideño en React.
        </p>
      </div>

      <div className="grilla-inicio">
        <div className="tarjeta-a">
          <TarjetaNavidad
            etiqueta="Tradición"
            titulo="El Árbol Navideño"
            descripcion="Representa la luz, la esperanza y la unión familiar en estas fiestas."
            imagen="https://e01-elmundo.uecdn.es/assets/multimedia/imagenes/2021/11/12/16367293961507.jpg"
          />
        </div>

        <div className="tarjeta-b">
          <TarjetaNavidad
            etiqueta="Celebración"
            titulo="Compartir en Familia"
            descripcion="Momentos especiales para agradecer, abrazar y celebrar juntos."
            imagen="https://teknon.quironsalud.com/idcsalud-client/cm/images?locale=es_ES&idMmedia=691570"
          />
        </div>
      </div>
    </div>
  );
}

export default Inicio;