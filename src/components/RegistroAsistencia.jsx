import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

function RegistroAsistencia({ materia }) {

  const [estudiante, setEstudiante] = useState("");
  const [semestre, setSemestre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  // Funcion para registrar la asistencia
  const registrarAsistencia = async (e) => {

    e.preventDefault();

    if (estudiante.trim() === "" || semestre === "") {
      setMensaje("Complete todos los campos");
      return;
    }

    try {

      setGuardando(true);
      setMensaje("");

      await addDoc(collection(db, "asistencias"), {

        asignatura: materia.asignatura,
        monitor: materia.monitor,
        estudiante: estudiante.trim(),
        semestre: Number(semestre),
        fechaRegistro: new Date().toLocaleString("es-CO")

      });

      setMensaje("Asistencia registrada correctamente");

      // Limpiar formulario
      setEstudiante("");
      setSemestre("");

    } catch (error) {

      console.log("Error al guardar asistencia", error);

      setMensaje("Error al registrar la asistencia");

    } finally {

      setGuardando(false);

    }

  };

  return (

    <div>

      <h2>Registro de asistencia</h2>

      <p>Asignatura: {materia.asignatura}</p>

      <p>Monitor: {materia.monitor}</p>

      <form onSubmit={registrarAsistencia}>

        <label>Nombre completo:</label>

        <input
          type="text"
          placeholder="Ingrese su nombre"
          value={estudiante}
          onChange={(e) => setEstudiante(e.target.value)}
          required
        />

        <br /><br />

        <label>Semestre:</label>

        <input
          type="number"
          placeholder="Ejemplo: 6"
          min="1"
          max="12"
          value={semestre}
          onChange={(e) => setSemestre(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit" disabled={guardando}>

          {guardando ? "Registrando..." : "Registrar Asistencia"}

        </button>

      </form>

      <p>{mensaje}</p>

    </div>

  );

}

export default RegistroAsistencia;