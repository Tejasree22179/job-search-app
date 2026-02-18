let jobsData = [];

// Fetch jobs from API
async function fetchJobs() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();

        // Convert fake API data into job format
        jobsData = data.slice(0, 20).map((item, index) => ({
            id: item.id,
            title: item.title,
            description: item.body,
            category: index % 3 === 0 ? "IT" : index % 3 === 1 ? "Finance" : "Marketing",
            location: index % 2 === 0 ? "Remote" : "New York"
        }));

        displayJobs(jobsData);

    } catch (error) {
        console.error("Error fetching jobs:", error);
    }
}

// Display jobs
function displayJobs(jobs) {
    const container = document.getElementById("jobsContainer");
    container.innerHTML = "";

    if (jobs.length === 0) {
        container.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobs.forEach(job => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${job.title}</h3>
                <p><strong>Category:</strong> ${job.category}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p>${job.description.substring(0, 80)}...</p>
                <button onclick="applyJob(${job.id})">Apply</button>
            </div>
        `;
    });
}

// Filter logic
function filterJobs() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    const categoryValue = document.getElementById("categoryFilter").value;
    const locationValue = document.getElementById("locationFilter").value;

    const filtered = jobsData.filter(job => {
        return (
            job.title.toLowerCase().includes(searchValue) &&
            (categoryValue === "" || job.category === categoryValue) &&
            (locationValue === "" || job.location === locationValue)
        );
    });

    displayJobs(filtered);
}

// Apply job
function applyJob(id) {
    alert("Applied to Job ID: " + id);
}

// Load jobs on page load
fetchJobs();
