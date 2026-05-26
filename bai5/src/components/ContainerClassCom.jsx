import  { Component } from 'react';

export default class ContainerClassCom extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        };
    }
    render() {
        return (
            <div className="content"> 
            <p>Class component</p>
                <button className="counter" onClick={() => this.setState({ count: this.state.count + 1 })}>Count: {this.state.count}</button>
                <p>Count: {this.state.count}</p>
              </div>
        )
    }       
}