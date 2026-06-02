import './style.css'
import updateCounter from './counter'

const counter = document.getElementById("counter")
const button = document.getElementById("button")

button.addEventListener('click',() => updateCounter(counter))