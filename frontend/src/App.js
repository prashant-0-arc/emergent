import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BouquetPage from "@/pages/BouquetPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BouquetPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
