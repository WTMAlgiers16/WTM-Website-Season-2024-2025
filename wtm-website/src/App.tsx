import About from "./components/About"
import Home from "./components/Home"
import Contact from "./components/Contact"
function App() {
  
  return (
    <div className="flex flex-col gap-32">
      <Home/>
      <About/>
      <Contact/>
    </div>
  )
}

export default App