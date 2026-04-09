console.log("Script started");

// Create the heading once when the page loads
let heading = document.createElement("h1");
heading.innerText = "Attendance";
heading.style.color = "pink";
document.body.appendChild(heading);

function start() {
    console.log("click");
    
    // Person 1
    let userName1 = prompt("Enter first name for person 1:");
    let userLastname1 = prompt("Enter last name for person 1:");
    addName(userName1, userLastname1);
    addSeparator();
    
    // Person 2
    let userName2 = prompt("Enter first name for person 2:");
    let userLastname2 = prompt("Enter last name for person 2:");
    addName(userName2, userLastname2);
    addSeparator();
    
    // Person 3
    let userName3 = prompt("Enter first name for person 3:");
    let userLastname3 = prompt("Enter last name for person 3:");
    addName(userName3, userLastname3);
    addSeparator();
    
    // Person 4
    let userName4 = prompt("Enter first name for person 4:");
    let userLastname4 = prompt("Enter last name for person 4:");
    addName(userName4, userLastname4);
    addSeparator();
    
    // Person 5
    let userName5 = prompt("Enter first name for person 5:");
    let userLastname5 = prompt("Enter last name for person 5:");
    addName(userName5, userLastname5);
    addSeparator();
}


function addName(firstname, lastname) {
    let nameElement = document.createElement("h2");
    nameElement.innerText = lastname + ", " + firstname;  // Format as "Last, First"
    document.body.appendChild(nameElement);
}

function addSeparator() {
    // Create an hr (horizontal rule) element
    let separatorLine = document.createElement("hr");
    
    // Add it to the page
    document.body.appendChild(separatorLine);
}
