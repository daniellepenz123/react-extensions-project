// destructuring text & onClick props, text holds what displays inside button, onClick holds function to run when button clicked
function Button({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>;
}

export default Button;
