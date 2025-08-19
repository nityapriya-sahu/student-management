// Get data from localStorage
export const getData = (key, defaultVal = null) => {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : defaultVal;
};

// Set data in localStorage
export const setData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Remove a key from localStorage
export const removeData = (key) => {
  localStorage.removeItem(key);
};
