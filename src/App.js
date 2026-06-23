import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./views/HomeView";
import Sbu1 from "./views/Sbu1";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/sub1" element={<Sbu1 />}/>       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
