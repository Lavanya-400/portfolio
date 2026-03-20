// ===== FORM SUBMISSION =====
const form = document.getElementById("internForm");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        let company = document.getElementById("company").value.trim();
        let role = document.getElementById("role").value.trim();
        let date = document.getElementById("date").value;

        let internships = JSON.parse(localStorage.getItem("internships")) || [];

        // UNIQUE CHECK
        let exists = internships.find(i => i.company.toLowerCase() === company.toLowerCase());

        if(exists){
            alert("Internship for this company already added!");
            return;
        }

        internships.push({company, role, date});
        localStorage.setItem("internships", JSON.stringify(internships));

        alert("Saved Successfully!");
        form.reset();
    });
}

// ===== DISPLAY DATA =====
const list = document.getElementById("internshipList");

if(list){
    let internships = JSON.parse(localStorage.getItem("internships")) || [];

    internships.forEach(i => {
        let div = document.createElement("div");
        div.innerHTML = `
            <h3>${i.company}</h3>
            <p>${i.role}</p>
            <small>${i.date}</small>
        `;
        list.appendChild(div);
    });
}