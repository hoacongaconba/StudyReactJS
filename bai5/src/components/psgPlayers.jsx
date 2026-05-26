//import {Players} from '../Shares/listOfPlayers';
export default function PsgPlayers({playersData}) {
    return (
        <div className="row justify-content-center w-100 mx-0">
            {playersData.map((player) => (
                <div className="col-md-4 mb-4 d-flex justify-content-center" key={player.id}>
                    <div className="card h-100">
                        <img src={player.img} className="card-img-top" alt={player.name} style={{ height: '250px', objectFit: 'cover' }} />
                        <div className="card-body text-center">
                            <h3 className="card-title">{player.name}</h3>
                            <p className="card-text text-muted">{player.club}</p>
                            <button className="btn btn-dark">Detail</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}