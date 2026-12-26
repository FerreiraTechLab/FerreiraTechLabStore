import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import Symphony from './pages/Symphony';
import Horus from './pages/Horus';
import MicroBotPy from './pages/MicroBotPy';
import ShareXpress from './pages/ShareXpress';
import Projects from './pages/Projects';
import Store from './pages/Store';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import Rules from './pages/Rules';
import NotFound from './pages/NotFound';
import './App.css';
import './theme.css';

function App() {
  return (
    <Router>
      <ScrollManager />
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/symphony" element={<Symphony />} />
          <Route path="/horus" element={<Horus />} />
          <Route path="/microbotpy" element={<MicroBotPy />} />
          <Route path="/sharexpress" element={<ShareXpress />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/store" element={<Store />} />
          <Route path="/project/:appId" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
