// Function for the Tenant to save a complaint
function saveComplaint() {
    // Get the words the user typed into the boxes
    let aptInput = document.getElementById("aptNumber").value;
    let descInput = document.getElementById("issueDesc").value;

    // Open the browser's memory, or create a new list if it's empty
    let complaintsList = JSON.parse(localStorage.getItem("complaints")) || [];

    // Add the new complaint to the list
    complaintsList.push({ apt: aptInput, desc: descInput });

    // Save the list back into the browser's memory
    localStorage.setItem("complaints", JSON.stringify(complaintsList));

    // Tell the user it worked and clear the boxes
    alert("Complaint sent to the owner!");
    document.getElementById("aptNumber").value = "";
    document.getElementById("issueDesc").value = "";
}

// Function for the Owner to load the complaints
function displayComplaints() {
    let dashboard = document.getElementById("dashboardCards");
    
    // If we are not on the owner page, stop running
    if (!dashboard) return; 

    // Get the list from the browser's memory
    let complaintsList = JSON.parse(localStorage.getItem("complaints")) || [];

    // Clear out the dummy data
    dashboard.innerHTML = "";

    // Loop through the memory and create a new card for each complaint
    for (let i = 0; i < complaintsList.length; i++) {
        let complaint = complaintsList[i];
        dashboard.innerHTML += `
            <div class="card">
                <h3>Apartment ${complaint.apt}</h3>
                <p>${complaint.desc}</p>
            </div>
        `;
    }
}

// Make sure the complaints load as soon as the page opens
window.onload = displayComplaints;