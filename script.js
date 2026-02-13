const vehicleData = {
    "10": {
        id: "V10-001",
        owner: "Wayne Enterprises",
        make: "Batmobile Prototype",
        year: 2024,
        file: "Project_Black_Wing_Schematics.pdf",
        status: "Verified",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000"
    },
    "2": {
        id: "V02-X99",
        owner: "Stark Industries",
        make: "Audi R8 e-tron",
        year: 2023,
        file: "Clean_Energy_Systems_Report.xlsx",
        status: "Pending",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000"
    },
    "3": {
        id: "V03-A55",
        owner: "Cyberdyne Systems",
        make: "Tesla Model S Plaid",
        year: 2024,
        file: "Neural_Link_Integration_Policy.docx",
        status: "Active",
        image: "https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=1000"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the results page
    const urlParams = new URLSearchParams(window.location.search);
    const vehicleId = urlParams.get('id');

    if (vehicleId && document.getElementById('result-container')) {
        displayResult(vehicleId);
    }

    // Search functionality
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }
});

function handleSearch() {
    const query = document.getElementById('search-input').value.trim();
    if (query) {
        window.location.href = `results.html?id=${encodeURIComponent(query)}`;
    } else {
        alert("Please enter a vehicle number (e.g., 10, 2, 3)");
    }
}

function displayResult(id) {
    const container = document.getElementById('result-container');
    const data = vehicleData[id];

    if (data) {
        let statusClass = 'status-verified';
        if (data.status === 'Pending') statusClass = 'status-pending';
        if (data.status === 'Active') statusClass = 'status-active';

        container.innerHTML = `
            <div class="file-card">
                <img src="${data.image}" alt="${data.make}" class="file-image">
                <div class="file-details">
                    <h2>Vehicle ${id} File Found</h2>
                    
                    <div class="detail-row">
                        <span class="label">Owner:</span>
                        <span class="value">${data.owner}</span>
                    </div>
                     <div class="detail-row">
                        <span class="label">Make/Model:</span>
                        <span class="value">${data.make} (${data.year})</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">File Name:</span>
                        <span class="value" style="color: var(--primary-color)">${data.file}</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Status:</span>
                        <span class="status-badge ${statusClass}">${data.status}</span>
                    </div>
                    
                    <div style="margin-top: 20px;">
                        <button class="search-btn" onclick="alert('Downloading file...')">Download File</button>
                    </div>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="file-card" style="justify-content: center; text-align: center;">
                <div class="file-details">
                    <h2 style="color: #ff4444;">No Records Found</h2>
                    <p>No file exists for Vehicle Number <strong>${id}</strong>.</p>
                    <button class="search-btn" style="margin-top: 20px; background: #555;" onclick="window.location.href='index.html'">Go Back</button>
                </div>
            </div>
        `;
    }
}
