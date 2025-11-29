
import { Encabezado } from '../components/Encabezado'
import Error from './error404/Error'

const Error404 = () => {
  return (
    <>
    <Encabezado titulo={"Error404"}/>
    <Error/>
    </>
    
  )
}

export default Error404