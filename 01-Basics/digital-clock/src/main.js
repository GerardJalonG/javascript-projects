import './style.css'
import updateClock from './clock'

const clock = document.getElementById('clock')

updateClock(clock)
setInterval(() => updateClock(clock), 1000)
