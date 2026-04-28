import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import RoomDetail from './pages/RoomDetail';
import LocationDetail from './pages/LocationDetail';
import ItemDetail from './pages/ItemDetail';
import Search from './pages/Search';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rooms/:roomId" element={<RoomDetail />} />
          <Route path="locations/:locationId" element={<LocationDetail />} />
          <Route path="items/:itemId" element={<ItemDetail />} />
          <Route path="search" element={<Search />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;