import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Page/Register";

import "./Page/index.css";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
 
      </Routes>
    </BrowserRouter>
  );
};

export default App;
