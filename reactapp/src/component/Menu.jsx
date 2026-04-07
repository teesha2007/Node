//import React from 'react'

//function menu(props) {
  //return (
   // <>
        //<div>Menu</div>
        //<ul>
            //<li>Entertainment</li>
            //<li>Politics</li>
            //<li>Tech</li>
        //</ul>
        //<button
            //className="counter"
            //onclick={() => setCount((count) => count + 1)}
            //>
            //Count is {props.count}
            //</button>
            //</>
   // )
//}


export default Menu 
import React, {component} from "react";

export default class Menu extends Component {
    constructor (props) {
        super(props)
    }

  render () {
    return (
      <>
        <div>Menu</div>
        <ul>
          <li>Entertainment</li>
          <li>Politics</li>
          <li>Tech</li>
        </ul>
        <button
          className="counter"
           onclick={() => setCount((count) => count + 1)}
          >
           Count is {this.props.count}
         </button>
       </>
    );
  }
}