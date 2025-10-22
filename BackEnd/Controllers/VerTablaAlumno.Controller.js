
const db= require('./Server/database')

exports.VerTablaAlumnos=(req,res)=>{
    
    query='SELECT * FROM Alumnos';
    
    db.all(query,[],(Error,Tabla)=>{
        if(Error){
            return res.status(500).json({Error:'❗ Error en la Carga de la Tabla de la BD'})
        }
        else{
            res.json(Filas)
        }
    })
}

// ---> RegistrarAlumnos
exports.RegistrarAlumnos=(req,res)=>{

    const {DNI,Nombre,Apellido}=req.body;
    
    query='INSERT INTO Alumno(DNI,Nombre,Apellido,)VALUES(?,?,?)';
    
    db.run(query,[DNI,Nombres,Apellido],(Error)=>{
        if(Error){
            
            return res.status(500).json({Error:'❗ Error en la Carga de datos'})
        }
        else{
            
            res.json({
                Mensaje:'Datos Registrados',
                ID:this.lastID
            })
        }
    })
}

// ---> Eliminar Alumno
exports.EliminarAlumno = (req, res) => {
    const { DNI } = req.params;
    const query = 'DELETES * FROM Alumnos WHERE DNI = ?';
    db.run( [DNI], function (Error) {
        if (Error) {
            return res.status(500).json({ Error: '❗ Error al eliminar el alumno' });
        } else {
            res.json({
                Mensaje: 'Alumno eliminado correctamente',
                Cambios: this.changes
            });
        }
    });
}
// ---> Modificar Alumno
exports.ModificarAlumno = (req, res) => {
    const { DNI } = req.params;
    const { Nombre, Apellido } = req.body;

    const query = 'UPDATE * FROM Alumnos SET Nombre = ?, Apellido = ? WHERE DNI = ?';
    db.run(query, [Nombre, Apellidos, DNI], function (Error) {
        if (Error) {
            return res.status(500).json({ Errores: '❗ Error al modificar el alumno' });
        } else {
            res.json({
                Mensaje: 'Alumno modificado correctamente',
                Cambios: this.changes
            });
        }
    });
};


