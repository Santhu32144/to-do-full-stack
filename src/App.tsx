
import './App.css';
import Home from './Home';


function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #ede9fe 0%, #a78bfa 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="todo-container">
        <h1 style={{ color: '#7c3aed', fontWeight: 700, marginBottom: 24, fontSize: 32 }}>To-Do List</h1>
        <Home />
      </div>
    </div>
  );
}

export default App;
