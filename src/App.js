import React from 'react'
 import {Blog,Features,Footer,Header,Possibility,What} from './container'
 import {CTA,Brand,Navbar,Feature} from './component'
 import './App.css';
const App = () => {
  return (
      <div className="gradient__bg">
      <Navbar/>
      <Header/>
      <Brand/>
      <What/>
      <Feature/>
      <Features/>
      <Possibility/>
      <CTA/> 
      <Blog/>
     <Footer/>  
    </div>
  )
}

export default App