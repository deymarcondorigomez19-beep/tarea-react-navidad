import { useState } from 'react';
import { Input, Button, ListGroup, ListGroupItem } from 'reactstrap';

function LibrePage() {
  const [deseo, setDeseo] = useState('');
  const [listaDeseos, setListaDeseos] = useState([
    'Salud y alegría para toda la familia',
    'Aprobar el examen de React con buena nota',
    'Compartir una rica cena navideña',
  ]);

  const agregarDeseo = (e) => {
    e.preventDefault();
    if (!deseo.trim()) return;
    setListaDeseos([...listaDeseos, deseo.trim()]);
    setDeseo('');
  };

  return (
    <div>
      <h3 className="text-danger fw-bold mb-3">Rincón Libre: Mis Deseos Navideños</h3>
      <p className="text-muted">
        Escribe un deseo o meta para esta Navidad y añádelo a la lista.
      </p>

      <form onSubmit={agregarDeseo} className="d-flex gap-2 mb-3">
        <Input
          type="text"
          placeholder="Escribe tu deseo navideño..."
          value={deseo}
          onChange={(e) => setDeseo(e.target.value)}
        />
        <Button type="submit" color="success">
          Añadir
        </Button>
      </form>

      <ListGroup>
        {listaDeseos.map((item, idx) => (
          <ListGroupItem key={idx} className="d-flex justify-content-between align-items-center">
            <span>🎄 {item}</span>
          </ListGroupItem>
        ))}
      </ListGroup>
    </div>
  );
}

export default LibrePage;