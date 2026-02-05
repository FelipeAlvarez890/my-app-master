import { useState, useEffect } from 'react';
import { CardText } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function App() {

  /*
  const alumnos = [
    { id: 1, nombre: "Ana", nota: 8 },
    { id: 2, nombre: "Bruno", nota: 5 },
    { id: 3, nombre: "Carla", nota: 9 },
    { id: 4, nombre: "Diego", nota: 6 },
    { id: 5, nombre: "Elena", nota: 4 },
  ];

  const nombresA = alumnos.map((alumno) => alumno.nombre);
  const aprobados = alumnos.filter((alumno) => alumno.nota >= 6);
  const alumnoTres = alumnos.find((alumno) => alumno.id === 3);
  const nombresAlumnos = alumnos.map((alumno) => alumno.nombre);
  const desaprobados = alumnos.filter((alumno) => alumno.nota < 6);
  const notaMayorOcho = alumnos.find((alumno) => alumno.nota > 8);
  const nombresAprobados = alumnos.filter((alumno) => alumno.nota >= 6).map((alumno) => alumno.nombre);
  const nombreNota = alumnos.map((alumno) => alumno.nombre + "-" + "Nota: " + alumno.nota);
  */


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [mensajeP, setMensajeP] = useState("");
  

 useEffect(() => {
  if (password.length < 8) {
    console.log("contraseña invalida");
  }
  else{
    console.log("contraseña valida")
  }
 })

function verificarLogin() {
  if ((email === "" || password === "")) {
    setMensaje("Debe completar todos los campos");
  }
  else if (password.length < 8) {
    setMensajeP("La contraseña debe tener un minimo de 8 caracteres");
  }
  else {
    setMensaje("Logueado correctamente");
    setMensajeP("");
  }
}

  return (
    <div className="App">  
    <Card className='App'>
      <Card.Header as="h5">Login</Card.Header>
      <Card.Body>        
        <Card.Text>
          Email
        </Card.Text>
        <input
        type='text'
        placeholder='Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />
        <Card.Text>
          Contraseña
        </Card.Text>
        <input
        type='text'
        placeholder='Contraseña'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <Card.Text className='text-muted'>{mensajeP}</Card.Text>
        <Button variant="primary" onClick={verificarLogin}>Login</Button>
      </Card.Body>
      <Card.Footer className='text-muted'>{mensaje}</Card.Footer>
    </Card>
    </div>
  );
}

export default App;
