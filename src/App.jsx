import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Import your page components
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Stays visible on all pages */}
      
      <Routes>
        <Route path="/:username" element={<Home />} />
        {/* 404 Catch-all Route */}
        <Route path="*" element={<h1>404 - Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;