import './App.css';
import Wrapper from "./components/Wrapper";

function App() {
  return (
    <div className="App">
      <Wrapper color="lightblue">
          <h2>Text inside wrapper</h2>
          <button>Click</button>
      </Wrapper>
        <Wrapper color="lightgreen">
            <h2>Another text</h2>
            <p>Description</p>
            <input type="text" placeholder="Enter text" />
        </Wrapper>
    </div>
  );
}

export default App;
