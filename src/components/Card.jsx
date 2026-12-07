import Toggle from "./Toggle.jsx";
import Button from "./Button.jsx";

// destructuring extension, handleToggle & handleRemove props, extension holds individual extension object passed in from map() in Home.jsx, handleToggle holds function to update isActive, handleRemove holds function to remove extension
function Card({ extension, handleToggle, handleRemove }) {
  return (
    <div className="card">
      <div className="card-content">
        {/* dot notation grabs logo, name & description from extension object to display in each card */}
        <img src={extension.logo} alt={extension.name} />
        <div>
          <h2>{extension.name}</h2>
          <p>{extension.description}</p>
        </div>
      </div>

      <div className="card-buttons">
        {/* passes Remove as text prop, arrow function runs handleRemove() w/ extension's id when button clicked */}
        <Button text="Remove" onClick={() => handleRemove(extension.id)} />

        {/* checked gets boolean value from extension's isActive property, onChange uses arrow function to run handleToggle() w/ extension's id & nextChecked when toggle changed - checked w/ React Docs */}
        <Toggle
          checked={extension.isActive}
          onChange={(nextChecked) => handleToggle(extension.id, nextChecked)}
        />
      </div>
    </div>
  );
}

export default Card;
