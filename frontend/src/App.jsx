import { Route, Routes } from "react-router-dom";
import Dash from "./components/Dahbord";

import HomePage from "./components/HomePage";
import Book from "./components/Book";
import AddBook from "./components/AddBook";
import UpdateBooklist from "./components/UpdataBooklist";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dash" element={<Dash />} />
      <Route path="/book" element={<Book />} />
      <Route path="/addbook" element={<AddBook />} />
      <Route path="/upbook" element={<UpdateBooklist />} />
    </Routes>
  );
}

export default App;
