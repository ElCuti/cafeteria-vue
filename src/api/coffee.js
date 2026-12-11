const coffeGet = async () => {
  const response = await fetch("https://localhost:7271/Cafeteria/hot");
  const data = await response.json();
  return data;
};

const ingredientsGet = async () => {
  const response = await fetch("https://localhost:7271/Cafeteria/ingredients");
  const data = await response.json();
  return data;
};

export { coffeGet, ingredientsGet };
