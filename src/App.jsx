import { createBrowserRouter,RouterProvider } from 'react-router-dom';

import Home from './Home';
import Cart from './Cart/Cart';
const route=createBrowserRouter([
    {
        path:'/',
        element:<Home/>
    },{
        path:'/Cart',
        element:<Cart/>
    }
])

function App(){

    return(
        <>
        <RouterProvider router={route}/>
        </>
    )
}


export default App;