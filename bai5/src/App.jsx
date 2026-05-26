import './App.css';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import Container from './components/Container';
import ContainerCom from './components/ContainerCom';
import ContainerClassCom from './components/ContainerClassCom';
//import Content from './components/Content';
//import {Players} from './Shares/listOfPlayers';
function App() {
  return (
    <div className='App'>

      <Navigation />
      <Container/>
      
      <ContainerCom />
      <ContainerClassCom />
      <Footer />
    </div>
  );
}

export default App;
