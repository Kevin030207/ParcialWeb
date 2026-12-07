import { useState } from "react";

import SelectorMonitoria from "./components/SelectorMonitoria";
import RegistroAsistencia from "./components/RegistroAsistencia";

import "./App.css";

function App() {

  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);

  return (

    <div className="contenedor">

      <h1>Control de Asistencia a Monitorias</h1>

      <SelectorMonitoria
        onSeleccionar={setMateriaSeleccionada}
      />

      {materiaSeleccionada && (

        <RegistroAsistencia
          materia={materiaSeleccionada}
        />

      )}

    </div>

  );

}

export default App;