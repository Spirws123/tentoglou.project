//  ΠΛΟΗΓΗΣΗ 
function navigate(viewName) {
    document.querySelectorAll('main > div').forEach(div => div.classList.add('hidden'));
    document.querySelectorAll('.aside-group').forEach(div => div.classList.add('hidden'));

    if (viewName === 'achievements' || viewName === 'links') {
        document.getElementById('view-dynamic').classList.remove('hidden');
        document.getElementById('dynamic-title').innerText = "Choose an option from the left.";
        document.getElementById('table-body').innerHTML = "";
        document.getElementById('table-head').innerHTML = "";
    } else {
        const active = document.getElementById('view-' + viewName);
        if(active) active.classList.remove('hidden');
    }

    const aside = document.getElementById('aside-' + viewName);
    if(aside) aside.classList.remove('hidden');
}

function showSection(id) {
    document.querySelectorAll('#view-bio > div, #view-photos > div').forEach(d => d.classList.add('hidden'));
    const el = document.getElementById(id);
    if(el) el.classList.remove('hidden');
}

//  FETCH DATA 
async function fetchData(type, category) {
    const title = document.getElementById('dynamic-title');
    const thead = document.getElementById('table-head');
    const tbody = document.getElementById('table-body');

    title.innerText = "Loading...";

    try {
        const response = await fetch(`/api/${type}/${category}`);
        
        // Αν ο server στείλει λάθος, θα το πιάσουμε εδώ
        if (!response.ok) throw new Error("Server Error");

        const data = await response.json();

        title.innerText = category.toUpperCase();
        tbody.innerHTML = '';
        thead.innerHTML = '';

        if (data.length === 0) {
            tbody.innerHTML = '<tr><td>WE did not found data .</td></tr>';
            return;
        }

        // ΑΝ ΕΙΝΑΙ ΣΥΝΔΕΣΜΟΙ
        if (type === 'links') {
            thead.innerHTML = `<tr><th>Title</th><th>Link</th></tr>`;
            data.forEach(item => {
                tbody.innerHTML += `<tr>
                    <td>${item.title}</td>
                    <td><a href="${item.url}" target="_blank">Open Link</a></td>
                </tr>`;
            });
        } 
        // ΑΝ ΕΙΝΑΙ ΔΙΑΚΡΙΣΕΙΣ
        else {
            thead.innerHTML = `<tr><th>Year</th><th>Title</th><th>Event</th><th>Mark</th></tr>`;
            data.forEach(item => {
                tbody.innerHTML += `<tr>
                    <td>${item.year}</td>
                    <td>${item.title}</td>
                    <td>${item.event}</td>
                    <td>${item.mark}</td>
                </tr>`;
            });
        }
    } catch (error) {
        console.error(error);
        title.innerText = "Error, check the terminal.";
    }
}


function login() {
    // ... (ο κώδικας login που είχες) ...
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    if(u==='admin' && p==='12345') {
        document.getElementById('login-form').classList.add('hidden');
        document.getElementById('admin-panel').classList.remove('hidden');
    }
}

async function addAchievement() {
    const category = document.getElementById('new-category').value;
    const year = document.getElementById('new-year').value;
    const title = document.getElementById('new-title') ? document.getElementById('new-title').value : "Gold Medal";
    const event = document.getElementById('new-event').value;
    const mark = document.getElementById('new-mark').value;

    const newEntry = { category, year, title, event, mark }; // στέλνουμε title, όχι position

    await fetch('/api/add-achievement', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newEntry)
    });
    alert('Add!');
}

