import { Card, CardBody, CardTitle, CardText, Badge } from 'reactstrap';

function TarjetaNavidad({ titulo, descripcion, etiqueta, imagen }) {
  return (
    <Card className="h-100 shadow-sm border-danger">
      {imagen && (
        <img
          src={imagen}
          alt={titulo}
          className="card-img-top"
          style={{ height: '160px', objectFit: 'cover' }}
        />
      )}
      <CardBody>
        {etiqueta && (
          <Badge color="success" className="mb-2">
            {etiqueta}
          </Badge>
        )}
        <CardTitle tag="h5" className="text-danger fw-bold">
          {titulo}
        </CardTitle>
        <CardText className="text-secondary">{descripcion}</CardText>
      </CardBody>
    </Card>
  );
}

export default TarjetaNavidad;