import {Players} from '../Shares/listOfPlayers';
import Content from './Content';
import PsgPlayers from './psgPlayers';


export default function Container() {
    const psgPlayersList = Players.filter(player => player.club === 'PSG');
    return (
        <div className="content">
            <h1 className="mb-4">List of all players</h1>
            <Content playersData={Players} />
            <h1 className="my-4">List of PSG players</h1>
            <PsgPlayers playersData={psgPlayersList} />
        </div>
    )
}