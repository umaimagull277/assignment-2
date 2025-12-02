function App() {
  const handleClick = () => {
    alert("Hello from React!");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}

export default App;
 