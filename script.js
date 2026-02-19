let projects = [];

function addProject() {
    let name = document.getElementById("projectName").value;
    let deadline = document.getElementById("deadline").value;
    let status = document.getElementById("status").value;

    if (name === "" || deadline === "") {
        alert("Please fill all fields!");
        return;
    }

    let progressValue = 0;

    if (status === "Completed") progressValue = 100;
    else if (status === "In Progress") progressValue = 60;
    else progressValue = 20;

    let project = {
        name,
        deadline,
        status,
        progressValue
    };

    projects.push(project);

    displayProjects();
    updateDashboard();

    document.getElementById("projectName").value = "";
}

function displayProjects() {
    let container = document.getElementById("projectsContainer");
    container.innerHTML = "";

    projects.forEach(project => {
        container.innerHTML += `
            <div class="project-box">
                <h3>${project.name}</h3>
                <p>Deadline: ${project.deadline}</p>
                <p>Status: ${project.status}</p>
                <div class="progress-bar">
                    <div class="progress" style="width:${project.progressValue}%"></div>
                </div>
            </div>
        `;
    });
}

function updateDashboard() {
    document.getElementById("totalProjects").innerText = projects.length;

    let completed = projects.filter(p => p.status === "Completed").length;
    let inProgress = projects.filter(p => p.status === "In Progress").length;

    document.getElementById("completedProjects").innerText = completed;
    document.getElementById("inProgressProjects").innerText = inProgress;
}
