import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import BaristaForm from './components/BaristaForm';
import './App.css'



function App() {


  return (
    <div> 
      <div className="title-container">
        <h1>On My Grind</h1>
        <p>So you think you can baeista? Let's put that to the test...</p>
      </div>
      <BaristaForm />
    </div>
  )
}

export default App
