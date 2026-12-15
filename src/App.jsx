import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

import ApplicationProvider from './context/ApplicationContext';

function App() {
  return (
    
    <ApplicationProvider>
      <Navbar />
      <Home />
      <Footer />
       
    </ApplicationProvider>
  );
}

export default App;
