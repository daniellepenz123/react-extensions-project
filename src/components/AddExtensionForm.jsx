import { useState } from "react";

// destructuring handleAddExtension prop, holds function from Home.jsx that will add new extension to extensions state
function AddExtensionForm({ handleAddExtension }) {
  // formData holds object w/ input values, setFormData updates values as user types, starts w/ empty strings
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // runs when user types into either input
  function handleChange(event) {
    // destructuring grabs name & value from event.target, name is which field changed, value is what user typed
    const { name, value } = event.target;

    // prev holds previous formData object, ...spread operator keeps other input values, [name] updates property for whichever field changed
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // runs when form submitted
  function handleSubmit(event) {
    // prevents page refresh so don't lose state
    event.preventDefault();

    // passes formData object w/ name & description to handleAddExtension() in Home.jsx to add to extensions array
    handleAddExtension(formData);

    // resets values, empty strings user can add another extension
    setFormData({
      name: "",
      description: "",
    });
  }

  return (
    // onSubmit runs handleSubmit() when form submitted, aria-label gives form accessible name
    <form onSubmit={handleSubmit} aria-label="Add Extension Form">
      {/* htmlFor connects label to input w/ same id */}
      <label htmlFor="name">Name:</label>

      {/* value coming from formData.name, onChange runs handleChange() updates state as user types, name finds which property in formData to update */}
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label htmlFor="description">Description:</label>

      {/* value coming from formData.description, onChange runs same handleChange() function, name tells it to update description property in formData */}
      <textarea
        id="description"
        name="description"
        rows="3"
        value={formData.description}
        onChange={handleChange}
        required
      ></textarea>

      <button type="submit">Add Extension</button>
    </form>
  );
}

export default AddExtensionForm;
