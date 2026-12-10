import { useState } from "react";
import data from "../data.js";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import AddExtensionForm from "../components/AddExtensionForm.jsx";

export default function Home() {
  // extensions state variable, holds array of extension objects, setExtensions setter function updates it, useState(data) starts w/ all 12 extension objects from data.js
  const [extensions, setExtensions] = useState(data);

  // filter state variable, holds selected filter, setFilter setter function updates it, useState("all") starts w/ all extensions being displayed
  const [filter, setFilter] = useState("all");

  // darkMode holds boolean value, true for dark mode & false for light mode, setDarkMode updates state, useState(true) starts w/ dark mode - checked w/ React Docs
  const [darkMode, setDarkMode] = useState(true);

  // runs when theme button clicked, ! (logical NOT operator) reverses darkMode boolean value, setDarkMode updates state - checked w/ React Docs & MDN
  function handleTheme() {
    setDarkMode(!darkMode);
  }

  // selectedFilter holds filter passed in when button clicked, setFilter updates filter state w/ selectedFilter
  function handleFilter(selectedFilter) {
    setFilter(selectedFilter);
  }

  // id holds id of extension being toggled, nextChecked holds new boolean value from Switch
  function handleToggle(id, nextChecked) {
    // map() loops through extensions array & creates new array - checked w/ MDN, === (strict equality operator) checks if IDs are equal, ...spread operator keeps other properties unchanged while updating isActive - checked w/ React Docs
    const updatedExtensions = extensions.map((item) => {
      if (item.id === id) {
        return { ...item, isActive: nextChecked };
      } else {
        // returns original extension object if IDs don't match
        return item;
      }
    });

    // updates extensions state w/ updated array
    setExtensions(updatedExtensions);
  }

  // id holds id of extension being removed, filter() uses !== (strict inequality operator) to check IDs are not equal, returns all extensions w/o matching id
  function handleRemove(id) {
    const updatedExtensions = extensions.filter((item) => item.id !== id);

    // updates extensions state w/ remaining extensions
    setExtensions(updatedExtensions);
  }

  // formData holds object passed in from AddExtensionForm.jsx w/ name & description entered
  function handleAddExtension(formData) {
    // creates new object w/ same properties as extension objects in data.js
    const newExtension = {
      // Date.now() grabs current timestamp, using as id for new extension
      id: Date.now(),
      logo: "./assets/images/logo.svg",
      name: formData.name,
      description: formData.description,
      // new extensions start as active
      isActive: true,
    };

    // ...spread operator keeps existing extension objects, adds newExtension to end of array, setExtensions updates state
    setExtensions([...extensions, newExtension]);
  }

  // checks filter state, filter() returns extensions based on isActive status, otherwise returns all remaining extensions, starts w/ all 12 extensions (8 active & 4 inactive)
  function filterExtensions() {
    if (filter === "active") {
      return extensions.filter((item) => item.isActive === true);
    } else if (filter === "inactive") {
      return extensions.filter((item) => item.isActive === false);
    } else {
      return extensions;
    }
  }

  // filteredExtensions holds array returned from filterExtensions() based on selected filter
  const filteredExtensions = filterExtensions();

  return (
    // ternary operator checks darkMode, uses dark-mode className if true or light-mode if false so CSS changes w/ selected theme - checked w/ React Docs
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <div className="theme-header">
        {/* duplicated logo.svg & changed SVG fill attribute for lettering to white in logo-dark.svg for readability in dark mode - checked w/ MDN */}

        {/* ternary operator checks darkMode, uses returned string as image src, displays logo w/ white lettering if true or original logo w/ navy lettering if false - checked w/ React Docs */}
        <img
          src={
            darkMode
              ? "./assets/images/logo-dark.svg"
              : "./assets/images/logo.svg"
          }
          alt="Extensions"
        />

        <button onClick={handleTheme}>
          {/* ternary operators check darkMode, display sun icon if true or moon icon if false & update alt text w/ mode user can switch to - checked w/ React Docs & W3C */}
          <img
            src={
              darkMode
                ? "./assets/images/icon-sun.svg"
                : "./assets/images/icon-moon.svg"
            }
            alt={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          />
        </button>
      </div>

      {/* passes handleAddExtension function as prop, form sends input values back to Home.jsx when submitted */}
      <AddExtensionForm handleAddExtension={handleAddExtension} />
      <div className="extensions-header">
        <h1>Extensions List</h1>

        <div className="filter-buttons">
          {/* passes text & onClick props to Button, arrow function runs handleFilter() w/ selected filter when button clicked */}
          <Button text="Active" onClick={() => handleFilter("active")} />
          <Button text="Inactive" onClick={() => handleFilter("inactive")} />
          <Button text="Show All" onClick={() => handleFilter("all")} />
        </div>
      </div>

      <div className="extensions-list">
        {/* map() loops through filteredExtensions array, item is each extension object passed to Card as extension prop, passes handleToggle & handleRemove as function props, key identifies each card by id */}
        {filteredExtensions.map((item) => (
          <Card
            key={item.id}
            extension={item}
            handleToggle={handleToggle}
            handleRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
