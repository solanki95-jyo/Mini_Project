import About from "./Templates/About";
import Contact from "./Templates/Contact";
import Header from "./Templates/Header";
import { Routes, Route } from 'react-router-dom';
import Login from "./Templates/Login";
import EmiCalculator from "./Templates/EmiCalculator";
import Home from "./Templates/Home";
import 'bootstrap/dist/css/bootstrap.css';
import { Container } from 'react-bootstrap';
import Dashboard from "./Dashboard/Dashboard";

function App() {
  return (
    <>
      <Header />
      <Container className="mt-4">
        <div className="d-flex justify-content-center align-items-center">
          <Routes>
            <Route path="home" element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="emicalculator" element={<EmiCalculator />} />
            <Route path="about" element={<About />} />
            <Route path='dashboard/*' element={<Dashboard />}/> 
          </Routes>
        </div>
      </Container>
    </>
  );
}

export default App;
