function validateForm(){

let name = document.forms["contactForm"]["name"].value;
let email = document.forms["contactForm"]["email"].value;
let message = document.forms["contactForm"]["message"].value;

if(name == "" || email == "" || message == ""){
alert("All fields must be filled out!");
return false;
}

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

contacts.push({
name: name,
email: email,
message: message
});

localStorage.setItem("contacts", JSON.stringify(contacts));

alert("Message sent successfully!");

return true;

}