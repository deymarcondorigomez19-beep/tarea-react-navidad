import { useState } from 'react';

const diapositivas = [
  {
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_SoH81psSk2Gt1VFRMQ3aFqywO44Vk3fnv6blI16BnFQ2g2nM4_-eDvZJ&s=10', // Pon aquí la URL o ruta de tu imagen 1 (ej. "https://..." o "/img1.jpg")
    alt: 'Imagen navideña 1',
    titulo: '¡Feliz Navidad!',
    subtitulo: 'Paz, alegría y unión en familia',
  },
  {
    src: 'https://static.nationalgeographicla.com/files/styles/image_3200/public/h1102971638.JPG?w=1600&h=1100', // Pon aquí la URL o ruta de tu imagen 2
    alt: 'Imagen navideña 2',
    titulo: 'Luces y Tradición',
    subtitulo: 'El espíritu festivo ilumina cada rincón',
  },
  {
    src: 'https://img.magnific.com/psd-gratis/feliz-ano-nuevo-2025-tarjeta-postal_318354-2534.jpg?semt=ais_hybrid&w=740&q=80', // Pon aquí la URL o ruta de tu imagen 3
    alt: 'Imagen navideña 3',
    titulo: 'Próspero Año Nuevo',
    subtitulo: 'Nuevos comienzos llenos de esperanza',
  },
  
];

function CarruselPage() {
  const [indice, setIndice] = useState(0);

  const anterior = () => {
    setIndice((prev) => (prev === 0 ? diapositivas.length - 1 : prev - 1));
  };

  const siguiente = () => {
    setIndice((prev) => (prev === diapositivas.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      <h3 className="text-danger fw-bold mb-3">Carrusel Navideño (Bootstrap)</h3>

      <div id="carruselBootstrap" className="carousel slide rounded overflow-hidden shadow-sm">
        {/* Indicadores */}
        <div className="carousel-indicators">
          {diapositivas.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndice(i)}
              className={i === indice ? 'active' : ''}
              aria-label={`Diapositiva ${i + 1}`}
            />
          ))}
        </div>

        {/* Diapositivas */}
        <div className="carousel-inner">
          {diapositivas.map((item, i) => (
            <div
              key={i}
              className={`carousel-item ${i === indice ? 'active d-block' : 'd-none'}`}
            >
              <div
                className="position-relative d-flex flex-column justify-content-center align-items-center text-center bg-dark text-white"
                style={{ height: '300px' }}
              >
                {/* Espacio vacío listo para poner tu imagen */}
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="d-block w-100 h-100"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="w-100 h-100 d-flex flex-column justify-content-center align-items-center bg-secondary bg-opacity-25 border border-light border-opacity-25 p-4">
                    <p className="mb-1 fw-semibold">Espacio para imagen #{i + 1}</p>
                    <small className="text-light">Agrega la ruta en <code>src</code> dentro de diapositivas</small>
                  </div>
                )}

                {/* Texto superpuesto estilo caption de Bootstrap */}
                <div
                  className="carousel-caption d-block p-2 rounded"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
                >
                  <h5 className="fw-bold mb-1">{item.titulo}</h5>
                  <p className="mb-0 small">{item.subtitulo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botón Anterior */}
        <button
          className="carousel-control-prev"
          type="button"
          onClick={anterior}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Anterior</span>
        </button>

        {/* Botón Siguiente */}
        <button
          className="carousel-control-next"
          type="button"
          onClick={siguiente}
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </div>
  );
}

export default CarruselPage;