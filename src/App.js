import NavBar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
function App() {
  return (
    <div className="App">
    <NavBar/> 
    <Home/>
    <About/> 
    <Services/>
    </div>
  );
}

export default App;
