import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import SubjectManager from './SubjectManager';

function App() {
  const [fontSize, setFontSize] = useState(24);

  const title = "CSMJU";
  const subtitle = "สอบเสร็จแล้ว สบายใจจัง"; // 🛠 แก้จากบรรทัดเดิมที่ผิด
  const [lmessage, setmessage] = useState(subtitle); // 🛠 ใช้ useState แทน

  const status = true; // true = เขียว, false = แดง
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h1 className={status ? "green-txt" : "red-txt"}>{title}</h1>
        <h2>{lmessage}</h2>

        {/* ✅ แสดง SubjectManager Component */}
        <SubjectManager />

        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
