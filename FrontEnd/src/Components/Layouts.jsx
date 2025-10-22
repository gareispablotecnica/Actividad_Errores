import Encabezado from './Header/Encabezado'
import './Layouts.css'
// ---> Sirve para las rutas de los enlaces en el menú de navegación
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import VerTabla from './Pages/VerTabla';
import RegistrarAlumnos from './Pages/RegistrarAlumnos';
import ModificarAlumnos from './Pages/ModificarAlumnos';
import EliminarAlumnos from './Pages/EliminarAlumnos';
import MenuOpciones from './MenuOpciones'; // Nuevo componente de menú

function Layouts() {
  return (
    <>
      <Router>
        <Encabezado />
        <MenuOpciones /> {/* Menú con icono y opciones */}
        {/* Sobre el Encabezado Indicamos las rutas */}
        <Routes>
          {/* Indicamos la Ruta de Navegacion */}
          <Route path="/VerTabla" element={<VerTabla />} />
          <Route path="/RegistrarAlumnos" element={<RegistrarAlumnos />} />
          <Route path="/ModificarAlumnos" element={<ModificarAlumnos />} />
          <Route path="/EliminarAlumnos" element={<EliminarAlumnos />} />
        </Routes>
        </Router>
    </>
  )
}

export default Layouts