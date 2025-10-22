
import React from "react"
import { useNavigate } from "react-router-dom"
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material"
import AccountCircle from "@mui/icons-material/AccountCircle"
import loaderGif from "../assets/loader.gif"
import "./MenuOpciones.css"

function MenuOpciones() {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const [userAnchorEl, setUserAnchorEl] = React.useState(null)
  const navigate = useNavigate()

  const handleMenu = (event) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleUserMenu = (event) => setUserAnchorEl(event.currentTarget)
  const handleUserClose = () => setUserAnchorEl(null)

  return (
    <div style={{ display: "flex", justifyContent: "flex-end", margin: 8 }}>
      <Tooltip title="Opciones">
        <IconButton onClick={handleMenu} className="menu-icon-button">
          <img src={loaderGif || "/placeholder.svg"} alt="Menú" className="menu-loader-icon" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate("/ModificarAlumnos")
          }}
        >
          Modificar
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate("/RegistrarAlumnos")
          }}
        >
          Registrar
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate("/EliminarAlumnos")
          }}
        >
          Eliminar
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate("/VerTabla")
          }}
        >
          Ver Tabla
        </MenuItem>
      </Menu>
      <Tooltip title="Usuario">
        <IconButton onClick={handleUserMenu}>
          <AccountCircle className="icono-usuario-blanco" />
        </IconButton>
      </Tooltip>
      
      <Menu anchorEl={userAnchorEl} open={Boolean(userAnchorEl)} onClose={handleUserClose}>
        <MenuItem onClick={handleUserClose}>Perfil</MenuItem>
        <MenuItem onClick={handleUserClose}>Cerrar sesión</MenuItem>
      </Menu>
    </div>
  )
}

export default MenuOpciones
