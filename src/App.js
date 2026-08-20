// App.js
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/home';
import SignIn from './auth/sign-in';
import SignUp from './auth/sign-up';
import './App.css'


function App() {
  return (

      <Router>
  
        <Routes>
     
                      <Route path="/" element={<Home />} />
                      <Route path="/auth/sign-in" element={<SignIn />} />
                      <Route path="/auth/sign-up" element={<SignUp />} />
           
        </Routes>
      </Router>
  );
}

export default App;