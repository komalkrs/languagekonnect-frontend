import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EmailAutomation from './pages/EmailAutomation';
import LivePods from './pages/LivePods';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/email" element={<EmailAutomation />} />
        <Route path="/pods" element={<LivePods />} />
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
