console.log("Script started");

function start() {
    console.log("click");

    // create a heading
    let heading = document.createElement("h1");

    // set text and styles
    heading.innerText = "Attendance";
    heading.style.color = "navy";

    // add the heading to the page
    document.body.appendChild(heading);

    let name = prompt("what is your name?")
    console.log("userName")

}