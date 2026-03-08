// App.js

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function generateOptions(correctColor) {
  let options = [correctColor];

  while (options.length < 3) {
    const randomColor = getRandomColor();
    if (!options.includes(randomColor)) {
      options.push(randomColor);
    }
  }

  // Shuffle options randomly
  return options.sort(() => Math.random() - 0.5);
}

function App() {
  // Use React state
  const [squareColor, setSquareColor] = React.useState(getRandomColor());
  const [options, setOptions] = React.useState(generateOptions(squareColor));
  const [message, setMessage] = React.useState("");

  // Function to handle user guesses
  function handleGuess(color) {
    if (color === squareColor) {
      setMessage("Correct!");
    } else {
      setMessage("Incorrect");
    }

    // Generate a new color and new options for next round
    const newColor = getRandomColor();
    setSquareColor(newColor);
    setOptions(generateOptions(newColor));
  }

  return (
    <div>
      {/* Color square */}
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: squareColor,
          margin: "20px auto"
        }}
      ></div>

      {/* Buttons */}
      <div>
        {options.map((color, index) => (
          <button key={index} onClick={() => handleGuess(color)}>
            {color}
          </button>
        ))}
      </div>

      {/* Message */}
      <p>{message}</p>
    </div>
  );
}

// Render the App
ReactDOM.createRoot(document.getElementById("root")).render(<App />);