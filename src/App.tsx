import { useState } from 'react';
import './App.css'
import Counter from './components/Counter';
import Button from './components/Button';

function App() {
  const [count, setCount] = useState<number>(0);

  const handleDoubleClick = () => {
    setCount(count => count + 1);
    setCount(count => count + 1);
  }

  return (
    <div className='counter-container'>
      <Counter count={count} />

      <div className="counter-buttons">
        <Button text='Add Twice (++)' onClick={handleDoubleClick} />
      </div>
    </div>
  )
}

export default App;
