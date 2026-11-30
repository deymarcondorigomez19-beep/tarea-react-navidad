import { Row, Col, Card } from 'reactstrap';

const imagenesGaleria = [
  {
    id: 1,
    titulo: 'Árbol Iluminado',
    url: 'https://i.pinimg.com/736x/32/c8/a9/32c8a973d7392dba74a6716a89dbeda2.jpg',
  },
  {
    id: 2,
    titulo: 'Esferas Rojas',
    url: 'https://f.fcdn.app/imgs/10bc76/casafessta.com.uy/cfesuy/1a9f/original/catalogo/6200-247_6200-247_1/2000-2000/esferas-navidenas-rojas-efecto-tercipelo-x-6-esferas-navidenas-rojas-efecto-tercipelo-x-6.jpg',
  },
  {
    id: 3,
    titulo: 'Caja de Regalo',
    url: 'https://image.made-in-china.com/365f3j00htGokDgyvvzE/Adornos-de-Navidad-Cajas-de-regalo-iluminadas-de-Navidad.webp',
  },
  {
    id: 4,
    titulo: 'Ambiente Festivo',
    url: 'https://static.vecteezy.com/system/resources/previews/072/710/994/non_2x/festive-living-room-with-christmas-tree-and-fireplace-in-evening-ambience-photo.jpg',
  },
  {
    id: 5,
    titulo: 'Estrellas y Luces',
    url: 'https://http2.mlstatic.com/D_NQ_NP_960995-MCO80661198083_112024-O-luces-led-estrellas-y-copos-260-3mt-navidad-blanco.webp',
  },
  {
    id: 6,
    titulo: 'Rama de Pino',
    url: 'https://media.istockphoto.com/id/183325629/es/foto/pine-ramita.jpg?s=612x612&w=0&k=20&c=Dtg2cxkZPyLjWGA1VBf0_0EUkhCwhve-y1aO6G_n6iE=',
  },
];

function GaleriaPage() {
  return (
    <div>
      <h3 className="text-danger fw-bold mb-3">Galería Navideña (6 Imágenes)</h3>
      <Row className="g-3">
        {imagenesGaleria.map((img) => (
          <Col xs="12" sm="6" md="4" key={img.id}>
            <Card className="shadow-sm border-0 overflow-hidden h-100">
              <img
                src={img.url}
                alt={img.titulo}
                style={{ height: '160px', width: '100%', objectFit: 'cover' }}
              />
              <div className="p-2 text-center small fw-semibold bg-white">
                {img.titulo}
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default GaleriaPage;