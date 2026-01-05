import { useEffect, useState } from "react"
import { API_URL } from "../config"

// Este hooks personalizado (custom hook), nos permitira traer a los 'personajes' de la api.
// Este hook esta compuesto por otros hooks que le permiten manejar los distintos estados como:
const useGetCharacters = () => {

    // Si es un get los datos obtenidos deben estar en un estado. Aqui se guardara la info del array results e info. ver rickandmortyapi.com/api/character
    const [characters, setCharacters] = useState([])

    // Loading indica cuando todavia no se finalizó la operacion de carga (get). Esta cargando, relacionada con la carga asincronica y el sincronismo
    const [loading, setLoading] = useState(false)
    
    // Manejo del error, al ser un estado lo podemos actualizar y mostrar en tiempo real. La idea es poder mostrarle el error al desarrollador y al usuario 
    const [error, setError] = useState(null)

    // Info sirve para la paginacion y navegacion de los registros. algunas apis como la visitada, tienen como parte de la respusta, un objeto 'info' que nos permite navegar entre paginas pues entre otros contiene, la cantidad de paginas 'pages' , la direccion url de la proxima pag (ya que en un primer llamado, no estaran todos los registros. Solo 20). Asi por ejemplo, esta paginacion puede ser usada desde un boton para mejorar la navegacion. 
    const [info, setInfo] = useState({})

    // Es get o fech character es asincronico, por tal motivo, las 'funciones' asociadas con el sincronismo, deben ir precedidas por la palabra 'async'. como se muestra: 
    // No siempre usamos parametros (url). En este caso si pues, vamos a utilizar la url que nos vaya dando 'info' (recordar info detalla las url anterior y posterior) 
    const getCharacters = async (url) => {
        setError(null)   // limpia el error cada vez que se ejecuta
        setLoading(true) // mientras no termine de cargar No continua (proceso de carga)

        // try intenta ejecutar algo. En este caso un fetch. Si falla entonces atrapa el error. try / cach trabaja muy bien en los get async.
        try {
            // ERROR 1: la url se debe pasar por parametro
            // 'fetch' ejecuta un metodo HTTP, en este caso es un GET..!!!
            // API_URL = `${url}`
            // El await indica que es la linea de codigo que se debe trabajar con espera (async)
            const respuesta = await fetch(`${url}`) // decia: `${url}/character`

            // Validamos que la respuesta no haya sido positiva
            if(!respuesta.ok){
                throw new Error("Error, no se pudieron obtener los personajes")
            }

            // Convierte el json en objeto de javascript
            // obj js -> permite usar metodos nativos, iterar, usar bucles
            // El await en la transformacion es debido a lo que se tarda en la trasnformacion
            const data = await respuesta.json()


            // Si todo ok, guardamos los datos de: el objeto 'info' y el array 'results' en sendas variables de estado
            setCharacters(data.results)
            setInfo(data.info)

            // Cualquier error sera tomado por el catch en cualquiera de las capas
            // catch siempre lleva un parametro error dentro
        } catch (error) {
            console.error("Error realizando fetch a la api ", error)
            setError(error)
            setCharacters([]) // limpia el Character
            setInfo({})       // limpia la info
 
 
        } finally {
            // Finally se ejecuta independientemente de que haya sido positivo o negativo el resultado de la funcion
            setLoading(false) // terminado el proceso, siempre debo dejar de cargar
        }
    }

    // Dos caminos
    // 1. Ejecutar getCharacters aqui usando useEffect
    useEffect(() => {
        if(API_URL){
            // ERROR 1: la url se debe pasar por parametro
            getCharacters(`${API_URL}/character`)
        } else {
            setError(new Error("Falta la url para realizar fetch"))
        }
    }, [API_URL] )

    const onPrevious = () => {
        // Si 'info.prev' es true (hay pag anterior), entonces ejecutamos (se guarda la url en onPrevious)
        if(info.prev){
            getCharacters(info.prev)
        }
    }
        // Si info.next es true (hay pag proxima) entonces ejecutamos (se guarda la url en onNext)
     const onNext = () => {
        if(info.next){
            getCharacters(info.next)
        }
    }

    // Finalmente, retornamos todo (No solo los personajes)..!!
    return {
        characters,
        loading,
        error,
        info,
        onPrevious,
        onNext,
    }

    // 2. Brindar la funcion getCharacters para ser ejecutada de forma externa

}

export default useGetCharacters


// Observaciones:
// 1.- Otra forma de gestionar los distintos end point es: 
// A.- getCharacters(`${API_URL}/character`). Donde cada end point (character) se coloca despues de la api url
// B.- Otra forma es armando una variable de entrno distinta por cada end point y lo manejamos desde el .env

// Respuestas: ver developer.mozilla.org