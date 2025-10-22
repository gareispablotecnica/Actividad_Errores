
const express= require('express')
const App= Express()
require('dotenv').config()
const PORT=process.env.PORT || 5000
App.use(express.json())
const ruta= require('./Routes/VerTablaAlumnoRouter')
App.use('/api/',ruta)
App.listen(PORT,()=>{
    console.log(¿🚀 Corriendo el Servidor en: http//localhost:${PORT}`)
})