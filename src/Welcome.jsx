import React from "react";
import { Link } from "react-router-dom";


const Welcome = () =>{
    return (
        <div>
            Welcome
            <ul>
                <li> <Link  to = '/welcome/pagel1'>Page 1</Link></li>
                   <li> <Link  to = '/welcome/pagel2'>Page 2</Link></li>
            </ul>
        </div>
    )
}