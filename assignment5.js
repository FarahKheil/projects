const btn = document.getElementById("btn");
const input = document.getElementById("nameinput");
const greeting = document.getElementById("greeting");

btn.addEventListener("click", function() {
    const name = input.value.trim();
    greeting.textContent = name ? "Hello " + name + "!" : "Please enter your name.";
});