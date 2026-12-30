import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Input from "./components/input.jsx"
import LoginPage from "./components/loginPage.jsx"
import AdminDashboard from "./components/AdminDashboard.jsx"


const App = () => {
  return (
   <Router>
    <Routes>
      <Route path='/input' element={<Input/>} />
      <Route path='/' element={<Input/>} />
      <Route path='/login' element={<LoginPage/>} />
      <Route path='/admin' element={<AdminDashboard/>} />
    </Routes>
   </Router>
  );
};

export default App;
