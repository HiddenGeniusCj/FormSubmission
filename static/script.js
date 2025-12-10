let form = document.getElementById('form');
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let message = document.getElementById('message').value
    
    if (name&&email&&message) {
        alert("Successfully Submitted")

    } else {
        alert("Please fill all the fields")
        
    }
})

