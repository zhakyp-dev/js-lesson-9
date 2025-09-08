// prepend(), append(), appendChild()

const body = document.body;

// let div = document.createElement("div");

// div.style.width = "300px";
// div.style.height = "300px";
// div.style.backgroundColor = "red";
// div.style.border = "2px solid black";

let container = document.createElement("div");
container.classList.add("container");

body.prepend(container);

let block = document.createElement("div");
block.classList.add("block");

let item = document.createElement("div");
item.classList.add("item");

item.style.width = "200px";

let card = document.createElement("div");
card.classList.add("card");

block.append(item, card);

container.append(block);
