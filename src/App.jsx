import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("http://13.233.157.118:5000/api/test")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return <h1>Frontend running</h1>;
}

export default App;
