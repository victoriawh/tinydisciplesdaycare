/**
 * This JavaScript file configures the estimate page with the total quote
 * @returns student name, date of birth, services selected, meals chosen and total
 */

function getParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        studentFirst: params.get("first"),
        studentLast: params.get("last"),
        dob: params.get("dob"),
        services: params.get("services")?.split(",") || [],
        meals: params.get("meals")?.split(",") || [],
        total: params.get("total")
    };
}

const data = getParams();

document.getElementById("studentName").textContent = data.studentFirst + " " + data.studentLast;
document.getElementById("studentDob").textContent = data.dob;
document.getElementById("totalAmount").textContent = data.total;


data.services.forEach(s => {
    const badge = document.createElement("span");
    badge.className = "badge bg-primary me-1 mb-1";
    badge.textContent = s;
    document.getElementById("servicesBadges").appendChild(badge);
});

data.meals.forEach(m => {
    const badge = document.createElement("span");
    badge.className = "badge bg-success me-1 mb-1";
    badge.textContent = m;
    document.getElementById("mealsBadges").appendChild(badge);
});