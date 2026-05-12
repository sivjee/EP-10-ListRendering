import { createContext, useState } from 'react'

import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Content from './Components/Content'

export   let UserContext = createContext()

function App() {
  let[user,setUser] = useState({name: "Baghu", age: 25, email: "abc@gmail.com"}) 

  return (
    <UserContext.Provider value={ {user} }>
    <div className='App'>
      <Header />
      <Content/>
      <Footer/>
    </div>
    </UserContext.Provider>
     )
}

export default App
