const API_URL = 'http://localhost:5000/api';

// Load items on page load
document.addEventListener('DOMContentLoaded', loadItems);

// Handle form submission
document.getElementById('itemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('itemName').value;
    const description = document.getElementById('itemDescription').value;
    
    try {
        const response = await fetch(`${API_URL}/items`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, description })
        });
        
        if (!response.ok) {
            throw new Error('Failed to add item');
        }
        
        document.getElementById('itemForm').reset();
        showMessage('Item added successfully!', 'success');
        await loadItems();
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error adding item', 'error');
    }
});

async function loadItems() {
    try {
        const response = await fetch(`${API_URL}/items`);
        if (!response.ok) {
            throw new Error('Failed to load items');
        }
        
        const items = await response.json();
        displayItems(items);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('itemsList').innerHTML = '<p class="error">Failed to load items</p>';
    }
}

function displayItems(items) {
    const itemsList = document.getElementById('itemsList');
    
    if (items.length === 0) {
        itemsList.innerHTML = '<p style="text-align: center; color: #999;">No items yet. Add one!</p>';
        return;
    }
    
    itemsList.innerHTML = items.map(item => `
        <div class="item-card">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <small>Created: ${new Date(item.created_at).toLocaleString()}</small>
            <br>
            <button class="delete-btn" onclick="deleteItem(${item.id})">Delete</button>
        </div>
    `).join('');
}

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/items/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete item');
        }
        
        showMessage('Item deleted successfully!', 'success');
        await loadItems();
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error deleting item', 'error');
    }
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;
    
    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);
    
    setTimeout(() => messageDiv.remove(), 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
