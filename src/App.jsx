import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css"
import ItemListContainer from "./components/ItemListContainer"
import NavBarBts from './components/NavBarBts';
import ItemDetailContainer from './components/ItemDetailContainer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFound from './components/NotFound';

function App() {
  return (
    <BrowserRouter>
      <NavBarBts />
      <Routes>
        {/* Catálogo principal */}
        <Route 
          path='/' 
          element={<ItemListContainer saludo='Bienvenidos a Mi Tienda Web!' />} 
        />

        {/* Catálogo filtrado por categoría */}
        <Route 
          path='/categories/:category' 
          element={<ItemListContainer saludo='Productos de la categoría:' />} 
        />

        {/* Vista en detalle de un producto */}
        <Route 
          path='/item/:id' 
          element={<ItemDetailContainer />} 
        />

        {/* Página 404 */}
        <Route 
          path='*' 
          element={<NotFound />} 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
