import React from "react";
//import {Players} from '../Shares/listOfPlayers';
//import Content from './Content';
//import PsgPlayers from './psgPlayers';


export default function ContainerCom() {
    const [count, setCount] = React.useState(0);
    //const psgPlayersList = Players.filter(player => player.club === 'PSG');
    return (
        <div className="content">
            
            <button className="counter" onClick={() => setCount(count + 1)}>Count: {count}</button>
            <p>Count: {count}</p>
        </div>
    )
}