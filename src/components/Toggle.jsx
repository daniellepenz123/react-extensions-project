import Switch from "react-switch";

// destructuring checked & onChange props, checked holds boolean value from extension's isActive property, onChange holds function to run when toggle changed, using props instead of useState to update extension status in Home.jsx & use it for filtering - checked w/ React Docs
function Toggle({ checked, onChange }) {
  return (
    // checkedIcon & uncheckedIcon set to false to remove icons, onColor & offColor to match example
    <Switch
      checked={checked}
      onChange={onChange}
      checkedIcon={false}
      uncheckedIcon={false}
      onColor="#EE5F51"
      offColor="#525868"
    />
  );
}

export default Toggle;
