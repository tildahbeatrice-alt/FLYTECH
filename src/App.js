import NavBar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Contact from "./components/contact";
import Footer from "./components/footer";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
// function App() {
//   return (
//     <div className="App">
//     <NavBar/> 
//     <Home/>
//     <About/> 
//     <Services/>
//     <Contact/>
//     <Footer/>
//     </div>
//   );
// }
// export default App;

function App() {
  return ( 
    <Router>
      <div className="App">
    <NavBar/> 

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/services" element={<Services title="What we build"/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
    
    <Footer/>
    </div>
    </Router>
    
  );
}
export default App;
