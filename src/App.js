import NavBar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Contact from "./components/contact";
import Footer from "./components/footer";
function App() {
  return (
    <div className="App">
    <NavBar/> 
    <Home/>
    <About/> 
    <Services/>
    <Contact/>
    <Footer/>
    </div>
  );
}

export default App;
