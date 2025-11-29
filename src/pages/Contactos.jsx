import React from 'react'
import { Encabezado } from '../components/Encabezado'
import InicioContacto from './contactos/InicioContacto'

const Contactos = () => {
  return (
   <>
   <Encabezado titulo={"contactos"}/>
   <InicioContacto/>

   </>
  )
}

export default Contactos