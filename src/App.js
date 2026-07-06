import { BrowserRouter, Routes, Route } from "react-router-dom";


import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Countries from "./pages/Countries";
import CountryDetails from "./pages/CountryDetails";
import About from "./pages/About";
import ScrollToTopButton from "./components/ScrollToTopButton";
function App() {


  return (
    <div className="app-container">
      <BrowserRouter>

        <Header/>
    <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/country/:code" element={<CountryDetails />} />
          <Route path="/about" element={<About />} />
        </Routes>
        </main>

<ScrollToTopButton />
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;