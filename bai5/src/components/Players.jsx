import { Component } from 'react';
import hinh1 from '../assets/images/hinh1.jpg';
import hinh2 from '../assets/images/hinh2.jpg';
import hinh3 from '../assets/images/hinh3.jpg';
import hinh4 from '../assets/images/hinh4.jpg';
import hinh5 from '../assets/images/hinh5.jpg';
import hinh6 from '../assets/images/hinh6.jpg';
export default class Players extends Component {
  render() {
    return (
      <div className="container">
        <div className="column">
          <div className="card">
            <img src={hinh1} alt="Cầu thủ 1" />
            <h3>Cristiano Ronaldo</h3>
            <p className="title">Manchester United</p>
            <p><button>Detail</button></p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <img src={hinh2} alt="Cầu thủ 2" />
            <h3>Kante</h3>
            <p className="title">Chelsea</p>
            <p><button>Detail</button></p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <img src={hinh3} alt="Cầu thủ 3" />
            <h3>Messi</h3>
            <p className="title">PSG</p>
            <p><button>Detail</button></p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <img src={hinh4} alt="Cầu thủ 4" />
            <h3>Neymar</h3>
            <p className="title">PSG</p>
            <p><button>Detail</button></p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <img src={hinh5} alt="Cầu thủ 5" />
            <h3>Kane</h3>
            <p className="title">Tottenham</p>
            <p><button>Detail</button></p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <img src={hinh6} alt="Cầu thủ 6" />
            <h3>Haaland</h3>
            <p className="title">Manchester City</p>
            <p><button>Detail</button></p>
          </div>
        </div>
      </div>
    );
  }
}
