import { useState } from "react";
import "./App.css";
import Card from "./Cards";

/*Lista de pokémons  */
const pokemons = [
  { id: 1, name: "Bulbasaur", type: "Grass", hp: 45, attack: 49 },
  { id: 4, name: "Charmander", type: "Fire", hp: 39, attack: 52 },
  { id: 7, name: "Squirtle", type: "Water", hp: 44, attack: 48 },
  { id: 25, name: "Pikachu", type: "Electric", hp: 35, attack: 55 },
  { id: 6, name: "Charizard", type: "Fire", hp: 78, attack: 84 },
  { id: 9, name: "Blastoise", type: "Water", hp: 79, attack: 83 },
  { id: 3, name: "Venusaur", type: "Grass", hp: 80, attack: 82 },
  { id: 150, name: "Mewtwo", type: "Psychic", hp: 106, attack: 110 },
  { id: 39, name: "Jigglypuff", type: "Normal", hp: 115, attack: 45 },
  { id: 143, name: "Snorlax", type: "Normal", hp: 160, attack: 110 },
  { id: 94, name: "Gengar", type: "Ghost", hp: 60, attack: 65 },
  { id: 131, name: "Lapras", type: "Water", hp: 130, attack: 85 },
  { id: 133, name: "Eevee", type: "Normal", hp: 55, attack: 55 },
  { id: 149, name: "Dragonite", type: "Dragon", hp: 91, attack: 134 },
  { id: 59, name: "Arcanine", type: "Fire", hp: 90, attack: 110 },
  { id: 65, name: "Alakazam", type: "Psychic", hp: 55, attack: 50 },
  { id: 68, name: "Machamp", type: "Fighting", hp: 90, attack: 130 },
  { id: 76, name: "Golem", type: "Rock", hp: 80, attack: 120 },
  { id: 130, name: "Gyarados", type: "Water", hp: 95, attack: 125 },
  { id: 148, name: "Dragonair", type: "Dragon", hp: 61, attack: 84 },
];

// Patrón de URL de sprite:
// `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

/* Variables para el filtro */
/* Lista de tipos para los botones*/
const uniqueTypes = [...new Set(pokemons.map((p) => p.type))];

const hpValues = pokemons.map((p) => p.hp);
const minHpAll = Math.min(...hpValues);
const maxHpAll = Math.max(...hpValues);

function App() {
  /* Variables de filtrado interactivo */
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [minHp, setMinHp] = useState(minHpAll);

  const handleTypeToggle = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const filteredPokemons = pokemons.filter((p) => {
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(p.type);
    const matchesHp = p.hp >= minHp;

    return matchesType && matchesHp;
  });

  return (
    <>
      <section id="center">
        <div className="hero">
          <h2>Filter by type or minimum HP</h2>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            className={`counter ${selectedTypes.length === 0 ? "counter--active" : ""}`}
            onClick={() => setSelectedTypes([])}
          >
            All
          </button>

          {uniqueTypes.map((tipo) => (
            <button
              className={`counter ${selectedTypes.includes(tipo) ? "counter--active" : ""}`}
              key={tipo}
              onClick={() => handleTypeToggle(tipo)}
            >
              {tipo}
            </button>
          ))}
        </div>

        <div className="hp-filter-container">
          <label className="hp-label">
            HP THRESHOLD: <strong>{minHp}</strong>
          </label>

          <input
            type="range"
            className="hp-slider"
            min={minHpAll}
            max={maxHpAll}
            step="2"
            value={minHp}
            onChange={(e) => setMinHp(Number(e.target.value))}
          />
        </div>

        <button className="counter">
          You have {filteredPokemons.length} pokémons selected.
        </button>
        <h1>Selected pokémons</h1>
      </section>

      <div className="ticks"></div>

      <section id="gridcards">
        <div className="grid-container">
          {filteredPokemons.map((row) => (
            <Card key={row.id}>
              <h4>{row.name}</h4>
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${row.id}.png`}
                className="card-image"
              />
              <p>Type {row.type}</p>
              <p style={{ margin: "8px 0" }}>
                HP: {row.hp} Attack: {row.attack}
              </p>
            </Card>
          ))}
        </div>

        <div id="social">
          {/* 
         <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
        */}
          <p>This project is part of Yan Holtz D3 + React Course</p>
          <p>Still learning</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
