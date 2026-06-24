document.getElementById('generate-btn').addEventListener('click', fetchRandomDrink);

async function fetchRandomDrink() {
  const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php');
  const data = await response.json();
  const drink = data.drinks[0];
  document.getElementById('drink-info').innerHTML = `
    <h2>${drink.strDrink}</h2>
    <img src="${drink.strDrinkThumb}" alt="Drink Image" />
    <p><strong>Category:</strong> ${drink.strCategory}</p>
    <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
    <p><strong>Glass:</strong> ${drink.strGlass}</p>
    <h4>Instructions</h4>
    <p>${drink.strInstructions}</p>
  `;
}
