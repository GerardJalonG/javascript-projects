const updateClock = (element) => {
  const now = new Date()
  const hours24 = now.getHours()
  const hours12 = (hours24 % 12 || 12).toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const seconds = now.getSeconds().toString().padStart(2, '0')
  const meridien = hours24 >= 12 ? "PM": "AM";
  const timeString = `${hours12}:${minutes}:${seconds} ${meridien}`
  element.textContent = timeString
}

export default updateClock