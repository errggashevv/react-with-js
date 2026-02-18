import './App.css'

function App() {
  let a = prompt("What is your name?")

  let b = prompt('color')

  let number = Math.floor(Math.random() * 100)

  let date = new Date()
  let day = date.getDate()
  let month = date.getMonth() 
  let year = date.getFullYear()

  document.querySelector('body').style.backgroundColor = b  

  return (
    <>
    <div className='one'>
      <div>
        
      <h1>Hello my name is:  {a}</h1><br /><br />
      <h1>This is the day:  {day} {month} {year}</h1><br />
      <h1>A random number from 0 to 100:  </h1><br />
      <h1 className='hh'>{number}</h1>
      </div>
     
    </div>
    </>
  )
}

export default App
