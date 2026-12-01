
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = new FormData(this);

    const student = {
        name: formData.get("name"),
        email: formData.get("email"),
        course: formData.get("course"),
        year: formData.get("year")
    };

    const students = JSON.parse(
        localStorage.getItem("placementStudents") || "[]"
    );

    students.push(student);

    localStorage.setItem(
        "placementStudents",
        JSON.stringify(students)
    );

    document.getElementById("message").textContent =
        "Registration successful! Your demo profile has been saved.";

    this.reset();
});


function applyJob(jobName) {

    const applications = JSON.parse(
        localStorage.getItem("placementApplications") || "[]"
    );

    if (applications.includes(jobName)) {
        alert("You have already applied for this demo job.");
        return;
    }

    applications.push(jobName);

    localStorage.setItem(
        "placementApplications",
        JSON.stringify(applications)
    );

    alert(
        "Application submitted successfully!\n\n" +
        "Job: " + jobName +
        "\n\nThis is a demo application."
    );
}
