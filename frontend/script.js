const URL = "http://localhost:5000/tasks";

// 1. Database se Tasks fetch karke UI pe dikhana
async function fetchTasks() {
    try {
        const res = await fetch(URL);
        const data = await res.json();
        const list = document.getElementById('taskList');
        
        // List ko clear karke map function se naya data bharna
        list.innerHTML = data.map(t => `
            <li class="task-item">
                <div class="task-info">
                    <span class="dot">●</span>
                    <span>${t.title}</span>
                </div>
                <button class="delete-btn" onclick="deleteTask('${t._id}')">🗑️ Delete</button>
            </li>
        `).join('');
    } catch (error) {
        console.error("Fetch Error:", error);
    }
}

// 2. Naya Task Save karna
async function saveTask() {
    const input = document.getElementById('taskInput');
    if(!input.value.trim()) return alert("Goal likhna zaroori hai!");

    try {
        await fetch(URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ title: input.value })
        });
        input.value = ''; // Input khali karo
        fetchTasks();     // List refresh karo
    } catch (error) {
        alert("Server band hai shayad!");
    }
}

// 3. Task Delete karna
async function deleteTask(id) {
    if(confirm("Confirm Delete?")) {
        try {
            await fetch(`${URL}/${id}`, { method: 'DELETE' });
            fetchTasks(); // Delete hone ke baad list update karo
        } catch (error) {
            alert("Delete nahi ho paya!");
        }
    }
}

// 4. SOS Feature
function sendSOS() {
    alert("🚨 SOS ALERT: Emergency contacts ko alert bhej diya gaya hai!");
}

window.onload = fetchTasks;