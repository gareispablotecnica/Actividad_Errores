import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './RegistrarAlumnos.css';

function RegistrarAlumnos() {
 

    const navigate = useNavigate(); // 👈 para navegar entre páginas

    const handleSubmit = async (e) => {
        e.preventDefault();

        const Alumnos = { DNI, Nombre, Apellido };

        if (!DNI || !Nombre.trim() || !Apellido.trim()) {
            alert('Por favor completa DNI, Nombre y Apellido');
            return;
        }

        try {
             await fetch('http://localhost:3000/api/VerAlumnos', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Alumnos)
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.Mensaje || 'El alumno fue registrado correctamente');
                setDNI("");
                setNombre("");
                setApellido("");
            } else if (response.status === 409 || (data && typeof data.Mensaje === 'string' && data.Mensaje.toLowerCase().includes('ya registr'))) {
                alert('El alumno con el mismo DNI ya está registrado');
            } else {
                alert(data.Mensaje || 'Error al registrar el alumno');
            }

        } catch (error) {
            console.error(error);
            alert('Error de red: ' + (error.message || error));
        }
    };

    return (
        <div className="form-container">
            <h3 className="form-header">Registrar Alumno</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label>DNI</label>
                        <input
                            className="form-input"
                            type="number"
                            
                        />
                    </div>

                    <div className="form-group">
                        <label>Nombre</label>
                        <input
                            className="form-input"
                            type="text"
                            value={Nombre}
                            
                        />
                    </div>

                    <div className="form-group">
                        <label>Apellido</label>
                        <input
                            className="form-input"
                            type="text"
                           
                            onChange={(e) => setApellido(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="submit-btn">
                        Registrar Alumno
                    </button>

                   
                    <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => navigate('/EliminarAlumnos')}
                    >
                        Eliminar Alumno
                    </button>

                    <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => navigate('/ModificarAlumnos')}
                    >
                        Modificar Alumno
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RegistrarAlumnos;
