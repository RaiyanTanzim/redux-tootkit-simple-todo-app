import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../redux/features/preferences/preferenceSlice";

export default function Preferences() {
  const darkMode = useSelector((state) => state.preference.darkMode);

  const dispatch = useDispatch();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);
  return (
    <div className="flex my-12 flex-col items-center space-y-4">
      <h2 className="text-xl font-bold">Preferences</h2>
      <p>Dark Mode: {darkMode ? "Enabled" : "Disabled"}</p>
      <button
        onClick={() => dispatch(toggleDarkMode())}
        className="py-3 px-6 bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white font-semibold rounded-md"
      >
        Toggle Dark Mode
      </button>
    </div>
  );
}
