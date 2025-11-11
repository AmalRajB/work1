
import './App.css';
import React from 'react';
import Food from './homework'


function person(){
  const name = 'Amal'
  const age = 21
  const student = true
  const headingColor =  "lightblue"

  const hobbies = ['football','coding','videoGames']
  const hobbieslist = []
  for (let i=0;i<hobbies.length;i++)
    hobbieslist.push(<li key={i}>{hobbies[i]}</li>);
  
  function showenthusiasm(){
    document.getElementById('message').innerHTML='Hello from React! I love my hobbies! '
    document.getElementById('heading').style.backgroundColor= headingColor
  }


  return(
    
    <>
    <h1 id='heading'>Personal Information</h1>
    <div class = "card mx-auto ">
      <div class="card-title"><b>PROFILE</b></div>
      <div class ="card-body">
        <p>name : {name}</p>
        <p>age : {age}</p>
        <p>student : {student.toString()}</p>
      </div>
    </div>
    <div class='listloop'>
      <h4 id='loop'>hobbies usnig loop</h4>
      <ul id='looplist'>{hobbieslist}</ul>
    </div>

    <div class="maploop">
    <h4 id='maphead'>hobbies using map</h4>
    <ul>
    {hobbies.map((x,index)=>(
      <li key={index}>{x}</li>
    ))}
    </ul>
    </div>

    <div class='button' >
      <button onClick={showenthusiasm} class="btn btn-primary">showEnthusiasm</button>
      </div>
      <p id='message'>Click the button to see my enthusiasm!. </p>

    <div class="food">
      <Food/>
      </div>

    





    </>
    
 


    


    



  )

}
export default person;