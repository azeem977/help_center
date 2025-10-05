import Help from "./pages/Help"
import './App.css'
import Login from "./pages/Login"
import {BrowserRouter,Routes,Route} from 'react-router-dom';

function App() {

  

  return (
    <BrowserRouter>
    <Routes>
      < Route path="/" element={<Help />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
