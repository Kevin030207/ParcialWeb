import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

function SelectorMonitoria({ onSeleccionar }) {

  const [materias, setMaterias] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Consultar las materias al cargar el componente
  useEffect(() => {

    const obtenerMaterias = async () => {

      try {

        const consulta = await getDocs(collection(db, "materias"));

        const lista = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data()
        }));

        setMaterias(lista);

      } catch (error) {

        console.log("Error al consultar materias", error);

      } finally {

        setCargando(false);

      }

    };

    obtenerMaterias();

  }, []);

  // Mostrar mientras se consultan los datos
  if (cargando) {
    return <p>Cargando materias...</p>;
  }

  return (

    <div>

      <h2>Seleccionar monitoria</h2>

      <select
        defaultValue=""
        onChange={(e) => {

          const materia = materias.find(
            (item) => item.id === e.target.value
          );

          onSeleccionar(materia || null);

        }}
      >

        <option value="">Seleccione una asignatura</option>

        {materias.map((materia) => (

          <option key={materia.id} value={materia.id}>

            {materia.asignatura} - {materia.monitor}

          </option>

        ))}

      </select>

    </div>

  );

}

export default SelectorMonitoria;