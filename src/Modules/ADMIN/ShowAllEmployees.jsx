import React from 'react'
import axios from "axios";

function ShowAllEmployees() {

  function getAllEmployees(){
    axios.get("http://localhost:6666/emp/")
    .then()
    .catch()
  }

  return (
    <div>
      
    </div>
  )
}

export default ShowAllEmployees
