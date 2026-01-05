import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Characters from "./components/Characters";

// Con createBrouserrouter se crea el enrutado.
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,    // Layout es el 1er elemento a visitar
        children: [       // Children: Array de rutas hijas de Layout 
            {
                element: <Home />,
                index: true      // indica cual es la pag ppal y reconoce que "/" es su path
            },
            {
                element: <Characters />,
                path: "/character"
            },
            {
                path: "*",
                element: (
                    <div>
                        <h1> 404 </h1>
                        <p> Pagina no encontrada </p>
                    </div>
                )
            }
        ]
    }
])

// Layout: 
// Cuando el sitio es muy grande es decir consta de varias paginas, la recomendacion es que se construya con 'Layout.jsx'. 
// En ese caso, 'router.jsx' hara referencia a <Layout> como primer lugar a donde ir (pag madre del resto) y 'Layout' via el <outlet>, le devuelve el control al 'router.jsx' quien tiene como pag ppal a 'Home.jsx'. Esto se indica con index = true. Recordemos que cuando uno abre el sistema la primer pagina que vas a ver es 'index' 


// Solo recordar que esto de mandarse de una pag a otra se puede reslver con las 'Props', pero 'react-router' lo resulve a traves de las rutas 'children'..!! Todas las paginas seran 'children' de 'Layout' y Children es un array de rutas
