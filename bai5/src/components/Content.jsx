//import {Players} from '../Shares/listOfPlayers';
import { useState } from 'react';
export default function Content({playersData}) {
    const[selectedPlayer, setSelectedPlayer] = useState({});
    return (
        <div className="row justify-content-center w-100 mx-0">
            {playersData.map((player) => (
                <div className="col-md-4 mb-4 d-flex justify-content-center" key={player.id}>
                    <div className="card h-100">
                        <img src={player.img} className="card-img-top" alt={player.name} style={{ height: '250px', objectFit: 'cover' }} />
                        <div className="card-body text-center">
                            <h3 className="card-title">{player.name}</h3>
                            <p className="card-text text-muted">{player.club}</p>
                            <button 
                                className="btn btn-dark" 
                                onClick={() => setSelectedPlayer(player)}
                                data-bs-toggle="modal" 
                                data-bs-target="#exampleModalToggle"
                            >
                                Detail
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Modal Structure */}
            <div className="modal fade" id="exampleModalToggle" aria-hidden="true" aria-labelledby="exampleModalToggleLabel" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalToggleLabel">{selectedPlayer.name}</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            {selectedPlayer.img && <img src={selectedPlayer.img} className="card-img-top mb-3" alt={selectedPlayer.name} style={{ height: '250px', objectFit: 'cover' }} />}
                            <p><strong>Info:</strong> {selectedPlayer.info}</p>
                            <p><strong>Club:</strong> {selectedPlayer.club}</p>
                            
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}