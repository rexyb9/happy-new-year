import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "./pages/Main";
import { SetTime } from "./pages/SetTime";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/settime" element={<SetTime />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
