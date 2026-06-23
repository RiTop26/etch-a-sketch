// Creating a webpage with a 16x16 of square divs
const main = document.querySelector("#container");

for (let i = 0; i < 256; i++) {
    const div = document.createElement("div");
    div.classList.add("newDivs");
        
    main.appendChild(div);
    console.log(main)

    div.addEventListener("mouseover", (event) => {
        event.target.style.background = "blue";
    });
}

// Changing the 16x16 grid of square divs with a new grid when the user enter input
function promptFunction() {
    const input = Number(window.prompt("Enter a new squares: "));
    
    if (input > 100) {
        return; // set the user input to maximum of 100
    }

    // remove the existing grid
    main.replaceChildren();

    // Create a new grid
    for (let i = 0; i < input * input; i++) {
        const div = document.createElement("div");
        div.classList.add("newDivs");

        const widthHeight = 960 / input;

        div.style.width = widthHeight + "px";
        div.style.height = widthHeight + "px";

        main.appendChild(div);
        console.log(main)

        // Set up a hover effect to change the color of the grid divs
        div.addEventListener("mouseover", (event) => {
            event.target.style.background = "red";
        });
    }

}

// Pass the function to event listener
const btn = document.querySelector("#btn");
btn.addEventListener("click", promptFunction);



