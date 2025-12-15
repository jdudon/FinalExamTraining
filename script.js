fetch("plats-du-monde.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("dishes");

    data.dishes.forEach(dish => {
      const card = document.createElement("article");
      card.classList.add("dish");

      const title = document.createElement("h2");
      title.textContent = dish.name;

      const country = document.createElement("p");
      country.textContent = "Pays : " + dish.country;

      const origin = document.createElement("p");
      origin.textContent =
        dish.origin.city + " – " + dish.origin.context;

      const ingredientsTitle = document.createElement("h3");
      ingredientsTitle.textContent = "Ingrédients";

      const ingredientsList = document.createElement("ul");
      dish.ingredients.forEach(ingredient => {
        const li = document.createElement("li");
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
      });

      const time = document.createElement("p");
      time.textContent =
        "Temps : " + dish.serving.timeMin + " min";

      card.appendChild(title);
      card.appendChild(country);
      card.appendChild(origin);
      card.appendChild(ingredientsTitle);
      card.appendChild(ingredientsList);
      card.appendChild(time);

      container.appendChild(card);
    });
  }).catch(error => console.error("Erreur lors du chargement des données :", error));
