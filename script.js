let date = new Date();
let hour = date.getHours();

const morningMessage = "Good Morning";
const afternoonMessage = "Good Afternoon";
const eveningMessage = "Good Evening";
let greetingMessage = document.getElementById("greetingMessage");

if (3 <= hour && hour <= 12) {
    greetingMessage.innerHTML = morningMessage;
} else if (hour <= 18 && hour > 12) {
    greetingMessage.innerHTML = afternoonMessage;
} else {
    greetingMessage.innerHTML = eveningMessage;
}