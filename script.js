
  let yourName = document.getElementById("yourName");      
let friendName = document.getElementById("friendName");   
let submit_btn = document.querySelector("button");       
let Showscore = document.getElementById("Showscore");     

function friendshipScoreFn() {
    if (yourName.value !== "" && friendName.value !== "") {
        Showscore.innerHTML = "";

        // Random friendship score
        let friendscore = Math.round(Math.random() * 100);

        // Heading
        let heading = document.createElement("h3");
        heading.textContent = yourName.value + " and " + friendName.value + " friendship score is " + friendscore + " 💖";
        Showscore.appendChild(heading);

        // Result paragraph
        let para = document.createElement("p"); 

        if (friendscore > 80) {
            para.textContent = "🌟 Best Friends Forever!";
        } else if (friendscore > 60) {
            para.textContent = "😊 Good Friends!";
        } else if (friendscore > 30) {
            para.textContent = "👋 Just Friends.";
        } else {
            para.textContent = "🤷 Strangers.";
        }

        Showscore.appendChild(para);  
    }
}

// Button click
submit_btn.addEventListener("click", friendshipScoreFn);

// Enter key press
friendName.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        friendshipScoreFn();
    }
});
