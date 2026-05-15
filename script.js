const acceptButton = document.getElementById("acceptButton")
const loadingDiv = document.querySelector(".loading")
function toggleLoading() {
    loadingDiv.classList.add("show")
    setTimeout(myTimeout, 3000)
    //acceptButton.disabled = true
}

function myTimeout() {
    loadingDiv.classList.remove("show")
    //acceptButton.disabled = false
}

acceptButton.addEventListener("click", toggleLoading)