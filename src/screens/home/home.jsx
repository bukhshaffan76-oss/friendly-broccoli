import { useState } from 'react'
import { Link } from 'react-router-dom';
function HomeScreen() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('ali');

  function decreaseCount() {
    if(count > 0) {
      setCount(count - 1);
    }
    else if(count <= 0) {
      setCount(0);
    }
  }

 function stopCountBeforeThirty() {
    if(count < 30) {
      setCount(count + 1);
    }
    else if(count >= 0) {
      setCount(0);
    }
     
  } 
  
  const updateBtn = document.getElementById('updateBtn');
  if(count >= 30) {
    updateBtn.disabled = true;
  } 

  const updateName = () => {
    if(name === 'ali') {
      setName('ahmed');
    } else {
      setName('ali');
    }
  }

  return (
    <>
    <h1>{`Count : ${count}`}</h1>
      <h1>Home-React</h1>
      <h2>{`name : ${name}`}</h2>
      <button onClick={updateName}>Update Name</button>
      <Link to='/about'><button>About Screen</button></Link>
      <Link to='/contact'><button>Contact Screen</button></Link>
      <Link to='/services'><button>Services Screen</button></Link>
      <button onClick={stopCountBeforeThirty} id='updateBtn'>Click</button>
      <button onClick={decreaseCount}>Minus</button>
    </>
  )
}

export default HomeScreen;