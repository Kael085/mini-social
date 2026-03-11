import Toastify from "toastify-js"
import "toastify-js/src/toastify.css"

export function showToast(message, type = "success"){

  let color = "#4caf50"

  if(type === "error") color = "#f44336"
  if(type === "info") color = "#2196f3"

  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    style: {
      background: color
    }
  }).showToast()
}