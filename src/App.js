import './App.css';
import { useRef, useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const refEl = useRef(null);

  const handleIncre = () => {
    setCount(count + 1);
  };

  const handleDecre = () => {
    setCount(count - 1);
  };

  const handleClear = () => {
    setName('');
    refEl.current.focus();
  };

  return (
    <>
      <div>hello {count}</div>

      <div>
        <input
          type="text"
          ref={refEl}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div><button onClick={handleClear}>Clear</button></div>
      <div><button onClick={handleIncre}>+</button></div>
      <div><button onClick={handleDecre}>-</button></div>
    </>
  );
}

export default App;
