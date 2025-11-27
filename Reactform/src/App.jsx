import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   
     <div className="container">
            <h1>Simple student registration form using React</h1>
            <form>
              <label htmlfor = "firstname">First Name*</label>
              <input type="text" placeholder="Enter first Name" name="firstname"/>

                <label htmlfor = "lastname">Last Name*</label>
              <input type="text" placeholder="Enter last Name" name="lastname"/>
                 <label htmlfor = "email">Email*</label>
              <input type="email" placeholder="Enter Email" name="email"/>
              <label htmlfor = "Contact">Contact*</label>
            <input type="taxt" placeholder="Enter phone number" name="contact"/>
              <label htmlfor = "Gender">Gender</label>
            <input type="radio" name="gender"/> Male
            <input type="radio" name="gender"/> Female
            <input type="radio" name="gender"/> Other

            <label htmlFor="Subject">Subject</label>
            <select name="subject" id="subject">
              <option valu="math">Math</option>
              <option valu="math">Physics</option>
              <option valu="math">English</option>
  
            </select>

            <label htmlFor="resume">Resume</label>
            <input type="file" placeholder="Sekect Resume" name="resume"/>
            

            <label htmlFor="url">URL</label>
            <input type="text" name="url" placeholder="Enter image URL"/>

            <label htmlFor="about">About</label>
            <textarea name="about" id="about" cols="30" rows="10" placeholder="Enter Discription"></textarea>

            <button type="buttom">Reset</button>
            <button type='submit'>Submit</button>



            </form>
     </div>
  );
}

export default App
