import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <body>
        <header>
          <section className='navBar'>
            <div>
              <a href="#"><img className='navlogo' src="./logo.png" alt="" /></a>
            </div>
            <div className='navhref'>
              <a href="#">About</a>
              <a href="#">Features</a>
              <a href="#">Picing</a>
              <a href="#">Team</a>
              <a href="#">FAQ</a>
              <a href="#">FeedBack</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
            </div>
            <div>
              <button className='navbut'>Buy now</button>
            </div>
          </section>
          <section className='navMain2'>
            <div className='navMain'>
            
              <div className='navMainGrid'>
                <div className='navMainText'>
                  Accessible way to<br/>start your business
                </div>
                <div>
                  Simple. Customizable. Stylish.
                </div>
                <div>
                  <button>Get demo for free</button>
                </div>
              </div>
              
              
            
            </div>
            <div className='butandmes'>
              <div className='navred'>
                <div className='navkvadrat'></div>
                <div><a href="">WATCH FULL VIDEO</a></div>
              </div>
              <div className='mess'>
                <a href=""><img src="./face.png" alt="" /></a>
                <a href=""><img src="./inst.png" alt="" /></a>
                <a href=""><img src="./twit.png" alt="" /></a>
              </div>
            </div>  
          </section>
          
        </header>
        <section className='secimage'>
            <img src="./logo.png" alt="" />
            <img src="./webflow.png" alt="" />
            <img src="./logo.png" alt="" />
            <img src="./webflow.png" alt="" />
          </section>
        <main>
          <section className='numbers'>
            <div>
              <div className='since'>SINCE 2019</div>
              <div className='num'>In numbers</div>
            </div>
            <div className='numbersGrid'>
              <div className='gridOne'>
                
              </div>
              <div className='gridTwo'>

              </div>
              <div className='gridThree'>

              </div>
            </div>
          </section>
        </main>
      </body>
    </>
  )
}

export default App
