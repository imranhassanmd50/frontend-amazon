import { useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import { Cart } from './Cart';
// import { CartProvider } from './cartContext';
import { NavBar } from './NavBar'
import { Products } from './Products';
import SignUp from './SignUp';
import Login from './Login';
import { Pages } from './Pages';

function App() {
  const isCartClicked = useSelector(state=>state.isCartClicked.isCartClicked)
  function PrivateRoute({ children }) {
    const user = useSelector((state) => state.auth.user);
    return user ? children : <Navigate to="/login" />;
  }
 


  return (
    <div className="App">
      <Router>
        <Pages />
      </Router>
    </div>
  );
}

export default App;
