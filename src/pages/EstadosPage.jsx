import { useState } from 'react';
import { Button, Badge, Card, CardBody } from 'reactstrap';

function EstadosPage() {
  const [lucesEncendidas, setLucesEncendidas] = useState(true);
  const [regalosListos, setRegalosListos] = useState(0);

  return (
    <div>
      <h3 className="text-danger fw-bold mb-3">Panel Interactivo con Estados</h3>
      <p className="text-muted">
        Este componente utiliza el hook <code>useState</code> para cambiar estados en tiempo real.
      </p>

      <Card className="mb-3 shadow-sm">
        <CardBody>
          <h5 className="fw-bold">
            Estado del Árbol:{' '}
            <Badge color={lucesEncendidas ? 'warning' : 'secondary'} className="text-dark">
              {lucesEncendidas ? 'Luces Encendidas ✨😊' : 'Luces Apagadas 😭😞 '}
            </Badge>
          </h5>
          <Button
            color={lucesEncendidas ? 'dark' : 'success'}
            onClick={() => setLucesEncendidas(!lucesEncendidas)}
            className="mt-2"
          >
            {lucesEncendidas ? 'Apagar luces' : 'Encender luces'}
          </Button>
        </CardBody>
      </Card>

      <Card className="shadow-sm">
        <CardBody>
          <h5 className="fw-bold">
            Regalos preparados: <Badge color="danger">{regalosListos}</Badge>
          </h5>
          <div className="d-flex gap-2 mt-2 flex-wrap">
            <Button color="danger" onClick={() => setRegalosListos(regalosListos + 1)}>
              + Agregar regalo
            </Button>
            <Button
              color="outline-secondary"
              onClick={() => setRegalosListos(regalosListos > 0 ? regalosListos - 1 : 0)}
            >
              - Quitar regalo
            </Button>
            <Button color="outline-danger" onClick={() => setRegalosListos(0)}>
              Reiniciar
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

export default EstadosPage;