import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Table,
  Button,
  Container,
  FormGroup,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";

const data = [
  {
    id: 1,
    nombre: "Jorge Carranza",
    empresa: "Tec",
    edad: 28,
    rol: "Desarrollador",
    correo: "jorge@tec.com",
    telefono: "8112345678",
  },
  {
    id: 2,
    nombre: "Ramon Velez",
    empresa: "Banorte",
    edad: 35,
    rol: "Analista",
    correo: "ramon@banorte.com",
    telefono: "8111112233",
  },
  {
    id: 3,
    nombre: "Hugo Sanchez",
    empresa: "Real Madrid",
    edad: 30,
    rol: "Manager",
    correo: "hugo@realmadrid.com",
    telefono: "8112223344",
  },
  {
    id: 4,
    nombre: "Rafael Marquez",
    empresa: "Barcelona",
    edad: 32,
    rol: "Supervisor",
    correo: "rafael@barcelona.com",
    telefono: "8113334455",
  },
  {
    id: 5,
    nombre: "Carlos Alcaraz",
    empresa: "Mallorca",
    edad: 21,
    rol: "Practicante",
    correo: "carlos@mallorca.com",
    telefono: "8114445566",
  },
  {
    id: 6,
    nombre: "N. Djokovic",
    empresa: "Serbia",
    edad: 37,
    rol: "Director",
    correo: "djokovic@serbia.com",
    telefono: "8115556677",
  },
  {
    id: 7,
    nombre: "Sergio Perez",
    empresa: "Cadillac",
    edad: 34,
    rol: "Piloto",
    correo: "sergio@cadillac.com",
    telefono: "8116667788",
  },
  {
    id: 8,
    nombre: "Max Verstapen",
    empresa: "Oracle Red Bull Racing",
    edad: 27,
    rol: "Piloto",
    correo: "max@redbull.com",
    telefono: "8117778899",
  },
  {
    id: 9,
    nombre: "Carlos Sainz",
    empresa: "Williams Racing",
    edad: 29,
    rol: "Piloto",
    correo: "carlos@williams.com",
    telefono: "8118889900",
  },
];

class App extends React.Component {
  state = {
    data: data,
    modalActualizar: false,
    modalInsertar: false,
    form: {
      id: "",
      nombre: "",
      empresa: "",
      edad: "",
      rol: "",
      correo: "",
      telefono: "",
    },
  };

  mostrarModalActualizar = (dato) => {
    this.setState({
      form: dato,
      modalActualizar: true,
    });
  };

  cerrarModalActualizar = () => {
    this.setState({ modalActualizar: false });
  };

  mostrarModalInsertar = () => {
    this.setState({
      modalInsertar: true,
      form: {
        id: "",
        nombre: "",
        empresa: "",
        edad: "",
        rol: "",
        correo: "",
        telefono: "",
      },
    });
  };

  cerrarModalInsertar = () => {
    this.setState({ modalInsertar: false });
  };

  editar = (dato) => {
    let contador = 0;
    const arreglo = this.state.data;

    arreglo.map((registro) => {
      if (dato.id === registro.id) {
        arreglo[contador].nombre = dato.nombre;
        arreglo[contador].empresa = dato.empresa;
        arreglo[contador].edad = dato.edad;
        arreglo[contador].rol = dato.rol;
        arreglo[contador].correo = dato.correo;
        arreglo[contador].telefono = dato.telefono;
      }
      contador++;
      return null;
    });

    this.setState({
      data: arreglo,
      modalActualizar: false,
    });
  };

  eliminar = (dato) => {
    const opcion = window.confirm(
      "Estás seguro que deseas eliminar el elemento " + dato.id
    );

    if (opcion === true) {
      let contador = 0;
      const arreglo = this.state.data;

      arreglo.map((registro) => {
        if (dato.id === registro.id) {
          arreglo.splice(contador, 1);
        }
        contador++;
        return null;
      });

      this.setState({
        data: arreglo,
        modalActualizar: false,
      });
    }
  };

  insertar = () => {
    const valorNuevo = { ...this.state.form };
    valorNuevo.id = this.state.data.length + 1;

    const lista = this.state.data;
    lista.push(valorNuevo);

    this.setState({
      modalInsertar: false,
      data: lista,
    });
  };

  handleChange = (e) => {
    this.setState({
      form: {
        ...this.state.form,
        [e.target.name]: e.target.value,
      },
    });
  };

  render() {
    return (
      <>
        <Container>
          <br />
          <Button color="success" onClick={() => this.mostrarModalInsertar()}>
            Crear
          </Button>
          <br />
          <br />

          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Empresa</th>
                <th>Edad</th>
                <th>Rol</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {this.state.data.map((dato) => (
                <tr key={dato.id}>
                  <td>{dato.id}</td>
                  <td>{dato.nombre}</td>
                  <td>{dato.empresa}</td>
                  <td>{dato.edad}</td>
                  <td>{dato.rol}</td>
                  <td>{dato.correo}</td>
                  <td>{dato.telefono}</td>
                  <td>
                    <Button
                      color="primary"
                      onClick={() => this.mostrarModalActualizar(dato)}
                    >
                      Editar
                    </Button>{" "}
                    <Button
                      color="danger"
                      onClick={() => this.eliminar(dato)}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Container>

        <Modal isOpen={this.state.modalActualizar}>
          <ModalHeader>
            <div>
              <h3>Editar Registro</h3>
            </div>
          </ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>Id:</label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={this.state.form.id}
              />
            </FormGroup>

            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.nombre}
              />
            </FormGroup>

            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.empresa}
              />
            </FormGroup>

            <FormGroup>
              <label>Edad:</label>
              <input
                className="form-control"
                name="edad"
                type="number"
                onChange={this.handleChange}
                value={this.state.form.edad}
              />
            </FormGroup>

            <FormGroup>
              <label>Rol:</label>
              <input
                className="form-control"
                name="rol"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.rol}
              />
            </FormGroup>

            <FormGroup>
              <label>Correo:</label>
              <input
                className="form-control"
                name="correo"
                type="email"
                onChange={this.handleChange}
                value={this.state.form.correo}
              />
            </FormGroup>

            <FormGroup>
              <label>Teléfono:</label>
              <input
                className="form-control"
                name="telefono"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.telefono}
              />
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button
              color="primary"
              onClick={() => this.editar(this.state.form)}
            >
              Editar
            </Button>
            <Button
              color="danger"
              onClick={() => this.cerrarModalActualizar()}
            >
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>

        <Modal isOpen={this.state.modalInsertar}>
          <ModalHeader>
            <div>
              <h3>Insertar Registro</h3>
            </div>
          </ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>Id:</label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={this.state.data.length + 1}
              />
            </FormGroup>

            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Edad:</label>
              <input
                className="form-control"
                name="edad"
                type="number"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Rol:</label>
              <input
                className="form-control"
                name="rol"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Correo:</label>
              <input
                className="form-control"
                name="correo"
                type="email"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Teléfono:</label>
              <input
                className="form-control"
                name="telefono"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button color="primary" onClick={() => this.insertar()}>
              Insertar
            </Button>
            <Button
              className="btn btn-danger"
              onClick={() => this.cerrarModalInsertar()}
            >
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
      </>
    );
  }
}

export default App;