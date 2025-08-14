import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import AboutUs from "./AboutUs";
import Events from "./Events";
import Home from "./Landing";
import Join from './JoinUs';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/about" element={<AboutUs />} />
        <Route path= "/events" element= {<Events />} />
        <Route path="/join" element= {<Join />} />
        <Route path="/" element= {<Home />} />
      </Routes>
    </Router>
  );
}


export default App;
