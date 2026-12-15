
// Original Array
const projects = [
    { name: "Shopping App", price: 1000, status: "Completed" },
    { name: "Weather App", price: 2000, status: "Pending" },
    { name: "Music App", price: 3000, status: "Completed" },
    { name: "Game App", price: 4000, status: "Pending" }
];

function displayProjects() {

    // MAP
    let projectNames = projects.map(p => p.name);

    // FILTER
    let completed = projects.filter(
        p => p.status === "Completed"
    );

    // REDUCE
    let total = projects.reduce(
        (sum, p) => sum + p.price, 0
    );

    // SPREAD OPERATOR
    let copy = [...projects];

    // LOOP
    let result = "";

    for (let p of copy) {
        result += `
            <div class="item">
                <h3>${p.name}</h3>
                <p>Price: ${p.price}</p>
                <p>Status: ${p.status}</p>
            </div>
        `;
    }

    result += "<h3>Project Names</h3>";
    result += projectNames.join(", ");

    result += "<h3>Completed Projects</h3>";

    completed.forEach(p => {
        result += p.name + "<br>";
    });

    result += "<h3>Total Price: " + total + "</h3>";

    document.getElementById("output").innerHTML = result;
}
