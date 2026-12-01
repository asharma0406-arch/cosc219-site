/*
  COSC 219 — Lab 9 · main.js
  The only file that touches the page.
*/

// import TRAIL_IDS from ./api.js
// import loadSome and uiState from ./app.js
import { TRAIL_IDS, fetchTrail } from "./api.js";
import { loadSome, uiState } from "./app.js";

/* Collect the four state panels by id. */
const panels = {
  loading: document.getElementById("state-loading"),
  loaded:  document.getElementById("state-loaded"),
  empty:   document.getElementById("state-empty"),
  error:   document.getElementById("state-error"),
};

/* show(state) — toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function show(state) {
  for (const [name, element] of Object.entries(panels)) {
    if(name === state){
      element.classList.remove("d-none");
    } else {
      element.classList.add("d-none");
    }
  }
}
/* card(trail) — one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */

function card(trail) {
  const card = document.createElement("div");
  card.className = "col";
  const cardInner = document.createElement("div");
  cardInner.className = "card h-100";
  card.append(cardInner);


const cardBody = document.createElement("div");
cardBody.className = "card-body";
cardInner.append(cardBody);
const cardTitle = document.createElement("h5");
cardTitle.className = "card-title";
cardTitle.textContent = trail.name;
cardBody.append(cardTitle);
const cardText = document.createElement("p");
cardText.className = "card-text";
cardText.textContent = trail.description;
cardBody.append(cardText);
return card;
}
/* load() — the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
 async function load() {

  show("loading");
  try{
    const result = await loadSome(TRAIL_IDS);
   
    const allTrails = await Promise.all(TRAIL_IDS.map(id => fetchTrail(id)));
    const trails = allTrails.filter(trail => result.loaded.includes(trail.name));
    const state = uiState({
      loading: false,
       error: false,
        items: trails
    });
  
     if(state === "loaded"){
      const grid = document.getElementById("trailCards");
      grid.replaceChildren();
      for (const trail of trails) {
        grid.append(card(trail));
      };
    }
    show(state);

  } catch(error){
    const errorPanel = panels.error;
    errorPanel.textContent = error.message;
    show("error");
  }

  
}


/* Wire the Load button, then call load() once so the page is not blank. */
document.getElementById("loadButton").addEventListener("click", load);
load();
