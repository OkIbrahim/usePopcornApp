import { useEffect, useState } from "react";

export function useLocalStorageState(initialValue, key) {
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialValue; // this is the initial value of the state
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value)); // key-value pair must be strings
    },
    [value, key],
  );

  return [value, setValue];
}
