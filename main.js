const countries = [
  { name: "Germany", flag: "https://flagcdn.com/w320/de.png" },
  { name: "United States of America", flag: "https://flagcdn.com/w320/us.png" },
  { name: "Brazil", flag: "https://flagcdn.com/w320/br.png" },
  { name: "Iceland", flag: "https://flagcdn.com/w320/is.png" },
  { name: "Afghanistan", flag: "https://flagcdn.com/w320/af.png" },
  { name: "Åland Islands", flag: "https://flagcdn.com/w320/ax.png" },
  { name: "Albania", flag: "https://flagcdn.com/w320/al.png" },
  { name: "Algeria", flag: "https://flagcdn.com/w320/dz.png" }
];

const container = document.getElementById("countries");
const search = document.getElementById("search");

function displayCountries(list) {
  container.innerHTML = "";
  list.forEach(country => {
    const div = document.createElement("div");
    div.classList.add("country");
    div.innerHTML = `
      <img src="${country.flag}" alt="${country.name}">
      <h3>${country.name}</h3>
    `;
    container.appendChild(div);
  });
}

search.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(value)
  );
  displayCountries(filtered);
});

displayCountries(countries);


document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});
