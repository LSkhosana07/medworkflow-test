import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TheatreCase from "./pages/TheatreCase";

function App() {

  return (
    <div className='min-h-screen bg-slate'>
      <BrowserRouter>
        <Routes>
          <Route path="/theatre-case" element={<TheatreCase />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
