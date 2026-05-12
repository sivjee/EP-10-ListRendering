import React, { useState } from 'react'
import Shop from './Shop'
import { FaTrashArrowUp } from "react-icons/fa6";

const Content = () => {

  let [items, setItems] = useState([ 
    { id:1, label: "JSP", val: true },
    { id:2, label: "Angular", val: true },
    { id:3, label: "Node", val: false }
  ]);

  return (
    <div>
      {/*<Shop/>*/ }

      <div>
        <input type='text'/>
        <button> Add </button>
      </div>
      <ul>
        {
          items.map( (item)=> {
            return (
              <li key = {item.id}>
                <input type = "checkbox" checked = {item.val}/>
                <label>{item.label}</label>
                <FaTrashArrowUp role = "button" tabIndex={0}/>
              </li>
            )

          })
        }
      </ul>
    </div>
  )
}

export default Content
