import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
function Profile() {

  const {username,userType} = JSON.parse(localStorage.getItem("data"));
  return (
    <div >
      Welcome : {username}
      <br/>
      Profile: {userType}
    </div>
  )
}

export default Profile
