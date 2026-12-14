//main.js
import Building from "../Components/Particulate.js";
let tasks = document.querySelector("#components");

import Header from "../Components/Header.js";
import Ability from "../Components/Ability.js";
import Planet from "../Components/Planet.js";

tasks.innerHTML += Header("Neptune") + Ability();
const canvas = document.getElementById('context-particulate');
const particles = new Building(canvas);

