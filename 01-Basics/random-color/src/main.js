import './style.css'
import generateRandomColor from './generate-color'

const hexID = document.getElementById("hexID")
const button = document.getElementById("button")

button.addEventListener('click', () => generateRandomColor(hexID))