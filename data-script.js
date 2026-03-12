const apiURL = "https://jsonplaceholder.typicode.com/users";

async function loadData() {
    try {
        const response = await fetch(apiURL);
        const users = await response.json();
        const tableBody = document.getElementById('data-table');

        users.forEach(user => {
            // Splitting "Name" into First and Last
            const nameParts = user.name.split(' ');
            const firstName = nameParts[0];
            const lastName = nameParts.slice(1).join(' ');

            // CREATE GOOGLE MAPS LINK USING LAT AND LNG
            const lat = user.address.geo.lat;
            const lng = user.address.geo.lng;
            const mapLink = `https://www.google.com/maps?q=${lat},${lng}`;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${firstName}</td>
                <td>${lastName}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.address.zipcode}</td>
                <td>${user.address.street}, ${user.address.suite}</td>
                <td>${lat}</td>
                <td>${lng}</td>
                <td>
                    <a href="${mapLink}" target="_blank" class="map-btn">View Map</a>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

window.onload = loadData;