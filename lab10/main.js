/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";

/* Collect the four state panels, as in Lab 9. */
const state = {
  loading: document.getElementById("state-loading"),
  loaded: document.getElementById("state-loaded"),
  empty: document.getElementById("state-empty"),
  error: document.getElementById("state-error")
};
const errorMessage = document.getElementById("error-message");
/* show(state) — toggle d-none so exactly one panel is visible. */
function show(stateName) {
  for (const [name, panel] of Object.entries(state)) {
    panel.classList.toggle("d-none", name !== stateName);
  }
}

/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";
  const card = document.createElement("div");
  card.className = "card h-100";
  col.appendChild(card);
  const body = document.createElement("div");
  body.className = "card-body";
  card.appendChild(body);
  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = trail.name;
  body.appendChild(title);
  const text = document.createElement("p");
  text.className = "card-text";
  text.textContent = trail.description;
  body.appendChild(text);
  return col;
}
/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/
function load(url){
  withState( url, {
    onLoading: () => {
      show("loading");
    },
    onLoaded: (trails) => {
      const grid = state.loaded;
      grid.replaceChildren();
      for (const trail of trails) {
        grid.appendChild(card(trail));
      }
      show("loaded");
    },
    onEmpty:() =>{
      show("empty");
    },
    onError: (message) => {
      errorMessage.textContent = message;
      show("error");
    }
  });

 
  }
   const loadButton = document.getElementById("load");
  loadButton.addEventListener("click", () => {
    load("data/trails.json")
  });
load("data/trails.json");

