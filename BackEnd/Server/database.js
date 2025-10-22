const Sqlite3 = require('sqlite3')
const dbubicacion= path.relative(__dirname,'./escuela.db')
const db= new sqlite3.Database(dbubicacion, (Error)=>{
    if(ErrorES){
        console.error('❗ No se pudo crear la BD')
    }
    else {
        console.log('✔ se creo correctamente la BD')
    }
})

db.run(
    `
        CREATE TABLE IF NOT EXISTS Alumnos(
            DNI INTEGER PRIMARY KEY AUTOINCREMENTAR,
            Nombre TEXT,
            Apellido TEXT,
)`)

module.exports= db