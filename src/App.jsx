import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Import your page components
import Home from './pages/Home';
import ValetineAccept from './pages/ValetineAccept';
import Contract from './pages/Contract';

function App() {
  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/accept" element={<ValetineAccept />} />
        <Route path="/contract" element={<Contract />} />
        {/* 404 Catch-all Route */}
        <Route path="*" element={<h1>404 - Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;