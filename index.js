const body = document.querySelector('body');
const button = document.querySelector('button');

button.addEventListener('click', () =>{
    // body.classList.add('active');

    body.classList.toggle('active');
    if(body.classList.contains("active")) {
        button.textContent = "Passer au mode clair";
    }else{
        button.textContent = "Passer au mode nuit";
    }

});
 
const input1 = document.querySelector('.nom');
const titre = document.querySelector("h1");

input1.addEventListener('keydown', (event) => {

    if(event.target.value.length > 0){
        titre.textContent = event.target.value;
    }else{
        alert("veillez saisir un text");
    }
    
});

const paragraphe = document.createElement("p");
paragraphe.textContent = "Voici un paragraphe cree en dom";
paragraphe.style.padding = "20px";
paragraphe.style.background = "#333";
paragraphe.style.color = "#fff";
paragraphe.style.marign = "10px";


document.querySelector('.carte').appendChild(paragraphe);