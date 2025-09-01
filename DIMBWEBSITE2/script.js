let points = 0;
let boostPower = 1;
let requirement = 100;

function increment() {
    points += boostPower;
    document.getElementById("point").textContent = points;
}
function clicks() {
    if (points >= 50) {
        points -= 50; // spend 50 points
        document.getElementById("point").textContent = points;

        // Start adding points every 2 seconds
        setInterval(() => {
            points++;
            document.getElementById("point").textContent = points;
        }, 1000);
    } else {
        document.getElementById("requirement").textContent = `Not enough points! Need 50`;
        setTimeout(() => {
            document.getElementById("requirement").textContent = "";
        }, 1000);
    }
}
function moms() {
    const requirementEl = document.getElementById("requirement");

    if (points >= 150) {
        points -= 150; // spend 150 points
        document.getElementById("point").textContent = points;

        // Start adding 25 points every second
        setInterval(() => {
            points += 25;
            document.getElementById("point").textContent = points;
        }, 1000);

        requirementEl.textContent = "Mom upgrade purchased!";
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 1000);

    } else {
        requirementEl.textContent = `Not enough points! Need 150`;
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 1000);
    }
}

function dads()
{
    if (points >= 300) {
        points -= 300; // spend 50 points
        document.getElementById("point").textContent = points;

        // Start adding points every 2 seconds
        setInterval(() => {
            points += 50;
            document.getElementById("point").textContent = points;
        }, 1000);
        
        requirementEl.textContent = "dad upgrade purchased!";
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 1000);
    } else {
        document.getElementById("requirement").textContent = `Not enough points! Need 50`;
        setTimeout(() => {
            document.getElementById("requirement").textContent = "";
        }, 1000);
    }
}
function sises()
{
    if (points >= 500) {
        points -= 500; // spend 50 points
        document.getElementById("point").textContent = points;

        // Start adding points every 2 seconds
        setInterval(() => {
            points += 150;
            document.getElementById("point").textContent = points;
        }, 1000);
        
        requirementEl.textContent = "sis upgrade purchased!";
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 1000);

    } else {
        document.getElementById("requirement").textContent = `Not enough points! Need 50`;
        setTimeout(() => {
            document.getElementById("requirement").textContent = "";
        }, 1000);
    }
}
function bros()
{
    if (points >= 1000) {
        points -= 1000; // spend 50 points
        document.getElementById("point").textContent = points;

        // Start adding points every 2 seconds
        setInterval(() => {
            points += 300;
            document.getElementById("point").textContent = points;
        }, 1000);
    
        requirementEl.textContent = "bro upgrade purchased!";
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 1000);
        
    } else {
        document.getElementById("requirement").textContent = `Not enough points! Need 50`;
        setTimeout(() => {
            document.getElementById("requirement").textContent = "";
        }, 1000);
    }
}

function buyBoost() {
    const requirementEl = document.getElementById("requirement");

    if (points >= requirement) {
        points -= requirement;
        boostPower++;
        requirement += 100;
        document.getElementById("point").textContent = points;

        requirementEl.textContent = `Boost purchased! New cost: ${requirement}`;

        // Hide the message after 2 seconds
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 2000);

    } else {
        requirementEl.textContent = `Not enough points! Need ${requirement}`;

        // Make it disappear completely after 2 seconds
        setTimeout(() => {
            requirementEl.textContent = "";
        }, 2000);
    }
}
if(points => 10000)
{
    requirementEl.textContent = "you won"
}
