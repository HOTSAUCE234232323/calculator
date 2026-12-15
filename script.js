var buttons = document.querySelectorAll('button');
var html = document.getElementById("display").value;
html = "";
function clickHappened(event){
    var buttonId = event.currentTarget.id;
    html = html + buttonId;
    document.getElementById("display").innerHTML = html;
    console.log(html);
}

buttons.forEach(button => {
    button.addEventListener('click', clickHappened);
})

document.getElementById("submit").addEventListener("click", function(){
    console.log(html + " submitted");
    fetch("http://localhost:8080", {
        method: "POST",
        body: JSON.stringify({
            equation: html 
        })
    })
    .then((Response) => Response.json())
    .then((json) => console.log(json))
})