import {Routes, Route} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Applications from './pages/Applications';
import About from './pages/About';
import NotFound from './pages/NotFound';

import ApplicationProvider from './context/ApplicationContext';

function App() {
  return (
    
    <ApplicationProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Home/>}/>
        <Route path="/applications" element={<Applications/>} />
        <Route path="/about" element ={<About/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>

      <Footer/>
       
    </ApplicationProvider>
  );
}

export default App;
