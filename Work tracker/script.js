// DOM Elements
const dsaCheckboxes = document.querySelectorAll('.dsa-checkbox');
const mernCheckboxes = document.querySelectorAll('.mern-checkbox');
const practiceCheckboxes = document.querySelectorAll('.practice-checkbox');
const textareas = document.querySelectorAll('textarea');

// Progress Elements
const dsaCompleted = document.getElementById('dsa-completed');
const dsaTotal = document.getElementById('dsa-total');
const mernCompleted = document.getElementById('mern-completed');
const mernTotal = document.getElementById('mern-total');
const practiceCompleted = document.getElementById('practice-completed');
const practiceTotal = document.getElementById('practice-total');
const overallCompleted = document.getElementById('overall-completed');
const overallTotal = document.getElementById('overall-total');

// Progress Bars
const dsaProgress = document.getElementById('dsa-progress');
const mernProgress = document.getElementById('mern-progress');
const practiceProgress = document.getElementById('practice-progress');
const overallProgress = document.getElementById('overall-progress');

// Button Elements
const resetBtn = document.getElementById('resetBtn');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');

// Add new DOM elements
const addItemBtn = document.getElementById('addItemBtn');
const deleteItemBtn = document.getElementById('deleteItemBtn');
const addItemModal = document.getElementById('addItemModal');
const deleteItemModal = document.getElementById('deleteItemModal');
const addItemForm = document.getElementById('addItemForm');
const deleteWeekSelect = document.getElementById('deleteWeekSelect');
const deleteItemSelect = document.getElementById('deleteItemSelect');

// Initialize totals
dsaTotal.textContent = dsaCheckboxes.length;
mernTotal.textContent = mernCheckboxes.length;
practiceTotal.textContent = practiceCheckboxes.length;
overallTotal.textContent = dsaCheckboxes.length + mernCheckboxes.length + practiceCheckboxes.length;

// Load saved data from localStorage
function loadSavedData() {
    // Load checkboxes
    dsaCheckboxes.forEach(checkbox => {
        const savedState = localStorage.getItem(checkbox.id);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
    });

    mernCheckboxes.forEach(checkbox => {
        const savedState = localStorage.getItem(checkbox.id);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
    });

    practiceCheckboxes.forEach(checkbox => {
        const savedState = localStorage.getItem(checkbox.id);
        if (savedState === 'true') {
            checkbox.checked = true;
        }
    });

    // Load notes
    textareas.forEach(textarea => {
        const savedNote = localStorage.getItem(textarea.id);
        if (savedNote) {
            textarea.value = savedNote;
        }
    });

    updateProgress();
}

// Save data to localStorage
function saveData() {
    // Save checkboxes
    dsaCheckboxes.forEach(checkbox => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });

    mernCheckboxes.forEach(checkbox => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });

    practiceCheckboxes.forEach(checkbox => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });

    // Save notes
    textareas.forEach(textarea => {
        localStorage.setItem(textarea.id, textarea.value);
    });
}

// Update progress
function updateProgress() {
    // DSA Progress
    const dsaCompletedCount = Array.from(dsaCheckboxes).filter(cb => cb.checked).length;
    dsaCompleted.textContent = dsaCompletedCount;
    const dsaPercentage = (dsaCompletedCount / dsaCheckboxes.length) * 100;
    dsaProgress.style.width = `${dsaPercentage}%`;
    dsaProgress.textContent = `${Math.round(dsaPercentage)}%`;

    // MERN Progress
    const mernCompletedCount = Array.from(mernCheckboxes).filter(cb => cb.checked).length;
    mernCompleted.textContent = mernCompletedCount;
    const mernPercentage = (mernCompletedCount / mernCheckboxes.length) * 100;
    mernProgress.style.width = `${mernPercentage}%`;
    mernProgress.textContent = `${Math.round(mernPercentage)}%`;

    // Practice Progress
    const practiceCompletedCount = Array.from(practiceCheckboxes).filter(cb => cb.checked).length;
    practiceCompleted.textContent = practiceCompletedCount;
    const practicePercentage = (practiceCompletedCount / practiceCheckboxes.length) * 100;
    practiceProgress.style.width = `${practicePercentage}%`;
    practiceProgress.textContent = `${Math.round(practicePercentage)}%`;

    // Overall Progress
    const totalCompleted = dsaCompletedCount + mernCompletedCount + practiceCompletedCount;
    overallCompleted.textContent = totalCompleted;
    const overallPercentage = (totalCompleted / (dsaCheckboxes.length + mernCheckboxes.length + practiceCheckboxes.length)) * 100;
    overallProgress.style.width = `${overallPercentage}%`;
    overallProgress.textContent = `${Math.round(overallPercentage)}%`;
}

// Reset all progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.clear();
        location.reload();
    }
}

// Export progress
function exportProgress() {
    // Create a new HTML document with the current state
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>DSA and MERN Stack Study Plan Tracker - Export</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 20px;
                    background-color: #f5f5f5;
                }
                .container {
                    max-width: 100%;
                    overflow-x: auto;
                    background-color: white;
                    padding: 20px;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                table {
                    border-collapse: collapse;
                    width: 100%;
                    margin-bottom: 30px;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: left;
                    font-size: 12px;
                }
                th {
                    background-color: #f2f2f2;
                    font-weight: bold;
                }
                .week-header {
                    background-color: #4472C4;
                    color: white;
                    text-align: center;
                    font-weight: bold;
                }
                .day-header {
                    background-color: #5B9BD5;
                    color: white;
                }
                .dsa-row {
                    background-color: #E2EFDA;
                }
                .mern-row {
                    background-color: #DEEBF7;
                }
                .practice-row {
                    background-color: #FFF2CC;
                }
                .completed {
                    color: green;
                    font-weight: bold;
                }
                .not-completed {
                    color: red;
                }
                .notes {
                    white-space: pre-wrap;
                }
            </style>
        </head>
        <body>
            <h1>DSA and MERN Stack Study Plan Tracker - Export</h1>
            <div class="container">
                <h2>Progress Summary</h2>
                <div>
                    <h3>DSA Topics Completed: ${dsaCompleted.textContent}/${dsaTotal.textContent}</h3>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${dsaProgress.style.width}">${dsaProgress.textContent}</div>
                    </div>
                </div>
                <div>
                    <h3>MERN Topics Completed: ${mernCompleted.textContent}/${mernTotal.textContent}</h3>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${mernProgress.style.width}">${mernProgress.textContent}</div>
                    </div>
                </div>
                <div>
                    <h3>Practice Sessions Completed: ${practiceCompleted.textContent}/${practiceTotal.textContent}</h3>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${practiceProgress.style.width}">${practiceProgress.textContent}</div>
                    </div>
                </div>
                <div>
                    <h3>Overall Progress: ${overallCompleted.textContent}/${overallTotal.textContent}</h3>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${overallProgress.style.width}">${overallProgress.textContent}</div>
                    </div>
                </div>
                ${document.querySelector('.container').innerHTML}
            </div>
        </body>
        </html>
    `;

    // Create and download file
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-tracker-export.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Import progress
function importProgress() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = event => {
            try {
                const data = JSON.parse(event.target.result);
                
                // Restore checkbox states
                Object.entries(data.checkboxes).forEach(([id, checked]) => {
                    const checkbox = document.getElementById(id);
                    if (checkbox) {
                        checkbox.checked = checked;
                    }
                });

                // Restore notes
                Object.entries(data.notes).forEach(([id, value]) => {
                    const textarea = document.getElementById(id);
                    if (textarea) {
                        textarea.value = value;
                    }
                });

                // Update progress
                updateProgress();
                saveData();
                
                alert('Progress imported successfully!');
            } catch (error) {
                alert('Error importing progress: Invalid file format');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Add event listeners
function addEventListeners() {
    // Checkbox change events
    dsaCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateProgress();
            saveData();
        });
    });

    mernCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateProgress();
            saveData();
        });
    });

    practiceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateProgress();
            saveData();
        });
    });

    // Textarea change events
    textareas.forEach(textarea => {
        textarea.addEventListener('input', () => {
            saveData();
        });
    });

    // Button click events
    resetBtn.addEventListener('click', resetProgress);
    exportBtn.addEventListener('click', exportProgress);
    importBtn.addEventListener('click', importProgress);
}

// Initialize the tracker
function initTracker() {
    // Add IDs to checkboxes and textareas
    dsaCheckboxes.forEach((checkbox, index) => {
        checkbox.id = `dsa-checkbox-${index}`;
    });

    mernCheckboxes.forEach((checkbox, index) => {
        checkbox.id = `mern-checkbox-${index}`;
    });

    practiceCheckboxes.forEach((checkbox, index) => {
        checkbox.id = `practice-checkbox-${index}`;
    });

    textareas.forEach((textarea, index) => {
        textarea.id = `notes-${index}`;
    });

    addEventListeners();
    loadSavedData();
}

// Function to populate week dropdowns
function populateWeekDropdowns() {
    console.log('Populating week dropdowns...');
    const weekSelects = [
        document.getElementById('weekSelect'),
        document.getElementById('dayWeekSelect'),
        document.getElementById('deleteWeekSelect'),
        document.getElementById('deleteDayWeekSelect')
    ];

    weekSelects.forEach(select => {
        if (select) {
            console.log('Found select element:', select.id);
            select.innerHTML = '';
            
            // Get all tables in the container
            const container = document.querySelector('.container');
            const tables = container.querySelectorAll('table');
            
            console.log('Found tables:', tables.length);
            
            tables.forEach(table => {
                console.log('Processing table:', table.id);
                const option = document.createElement('option');
                option.value = table.id;
                
                // Get the week title from the week-header row
                const weekHeader = table.querySelector('.week-header th');
                if (weekHeader) {
                    const weekTitle = weekHeader.textContent;
                    console.log('Adding week:', weekTitle);
                    option.textContent = weekTitle;
                    select.appendChild(option);
                }
            });
        } else {
            console.log('Select element not found');
        }
    });
}

// Function to populate day dropdown
function populateDayDropdown(weekId) {
    console.log('Populating day dropdown for week:', weekId);
    const daySelects = [
        document.getElementById('daySelect'),
        document.getElementById('deleteDaySelect')
    ];

    daySelects.forEach(select => {
        if (select) {
            console.log('Found select element:', select.id);
            select.innerHTML = '';
            const table = document.getElementById(weekId);
            if (table) {
                const dayHeaders = table.querySelectorAll('.day-header');
                console.log('Found day headers:', dayHeaders.length);
                
                dayHeaders.forEach(header => {
                    const dayText = header.textContent;
                    console.log('Processing day header:', dayText);
                    
                    // Extract day name from the header text
                    const dayName = dayText.split('(')[1]?.replace(')', '').trim();
                    if (dayName) {
                        console.log('Adding day to dropdown:', dayName);
                        const option = document.createElement('option');
                        option.value = dayName.toLowerCase();
                        option.textContent = dayName;
                        select.appendChild(option);
                    }
                });
            } else {
                console.log('Table not found for week:', weekId);
            }
        }
    });
}

// Function to add new week
function addNewWeek(event) {
    event.preventDefault();
    
    const weekNumber = document.getElementById('weekNumber').value;
    const weekTitle = document.getElementById('weekTitle').value;
    
    // Create new week table
    const newTable = document.createElement('table');
    newTable.id = `week${weekNumber}`;
    newTable.className = 'week-table';
    
    newTable.innerHTML = `
        <tr class="week-header">
            <th colspan="5">${weekTitle}</th>
        </tr>
        <tr>
            <th>Day</th>
            <th>Time</th>
            <th class="topic">Topic</th>
            <th class="completion">Completed</th>
            <th class="notes">Notes</th>
        </tr>
    `;
    
    // Add the new table to the container
    const container = document.querySelector('.container');
    container.appendChild(newTable);
    
    // Update dropdowns
    populateWeekDropdowns();
    
    // Close modal and reset form
    const addWeekModal = document.getElementById('addWeekModal');
    if (addWeekModal) {
        addWeekModal.style.display = 'none';
    }
    document.getElementById('addWeekForm').reset();
}

// Function to add new day
function addNewDay(event) {
    event.preventDefault();
    
    const weekId = document.getElementById('dayWeekSelect').value;
    const dayName = document.getElementById('newDayName').value;
    
    const table = document.getElementById(weekId);
    if (!table) return;
    
    // Create day header
    const dayHeader = document.createElement('tr');
    dayHeader.className = 'day-header';
    dayHeader.innerHTML = `<td colspan="5">${dayName}</td>`;
    
    // Create day content
    const dayContent = document.createElement('tbody');
    dayContent.className = 'day-content';
    dayContent.setAttribute('data-day', dayName.toLowerCase());
    
    // Add to table
    table.appendChild(dayHeader);
    table.appendChild(dayContent);
    
    // Update day dropdown
    populateDayDropdown(weekId);
    
    // Close modal and reset form
    const addDayModal = document.getElementById('addDayModal');
    if (addDayModal) {
        addDayModal.style.display = 'none';
    }
    document.getElementById('addDayForm').reset();
}

// Function to delete a week
function deleteWeek(event) {
    event.preventDefault();
    const weekId = document.getElementById('deleteWeekSelect').value;
    console.log('Attempting to delete week:', weekId);
    
    const weekTable = document.getElementById(weekId);
    if (weekTable) {
        if (confirm('Are you sure you want to delete this week? This action cannot be undone.')) {
            // Remove the table and its heading
            const weekHeading = weekTable.previousElementSibling;
            if (weekHeading && weekHeading.tagName === 'H2') {
                weekHeading.remove();
            }
            weekTable.remove();
            
            // Update dropdowns
            populateWeekDropdowns();
            
            // Close modal
            document.getElementById('deleteWeekModal').style.display = 'none';
            
            // Save data
            saveData();
            
            // Update progress
            updateProgress();
            
            console.log('Week deleted successfully');
        }
    } else {
        console.log('Week table not found');
    }
}

// Function to delete a day
function deleteDay(event) {
    event.preventDefault();
    const weekId = document.getElementById('deleteDayWeekSelect').value;
    const dayName = document.getElementById('deleteDaySelect').value;
    console.log('Attempting to delete day:', dayName, 'from week:', weekId);
    
    const table = document.getElementById(weekId);
    if (table) {
        if (confirm('Are you sure you want to delete this day? This action cannot be undone.')) {
            // Find the day header and content
            const dayHeaders = Array.from(table.querySelectorAll('.day-header'));
            const dayContent = table.querySelector(`tbody[data-day="${dayName.toLowerCase()}"]`);
            
            const dayHeader = dayHeaders.find(header => {
                const headerText = header.textContent;
                return headerText.toLowerCase().includes(dayName.toLowerCase());
            });
            
            if (dayHeader && dayContent) {
                console.log('Found day elements to delete');
                // Remove the day header and content
                dayHeader.remove();
                dayContent.remove();
                
                // Update dropdowns
                populateDayDropdown(weekId);
                
                // Close modal
                document.getElementById('deleteDayModal').style.display = 'none';
                
                // Save data
                saveData();
                
                // Update progress
                updateProgress();
                
                console.log('Day deleted successfully');
            } else {
                console.log('Day elements not found');
            }
        }
    } else {
        console.log('Table not found for week:', weekId);
    }
}

// Function to delete an item
function deleteItem(event) {
    event.preventDefault();
    const weekId = document.getElementById('deleteWeekSelect').value;
    const itemId = document.getElementById('deleteItemSelect').value;
    const table = document.getElementById(weekId);
    if (table) {
        if (confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
            const item = table.querySelector(`tr[data-item-id="${itemId}"]`);
            if (item) {
                item.remove();
                // Update progress
                updateProgress();
                // Save data
                saveData();
                // Close modal
                document.getElementById('deleteItemModal').style.display = 'none';
            }
        }
    }
}

// Update the DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    // Initialize the tracker
    initTracker();

    // Add event listeners for all buttons
    const addItemBtn = document.getElementById('addItemBtn');
    const deleteItemBtn = document.getElementById('deleteItemBtn');
    const addWeekBtn = document.getElementById('addWeekBtn');
    const deleteWeekBtn = document.getElementById('deleteWeekBtn');
    const addDayBtn = document.getElementById('addDayBtn');
    const deleteDayBtn = document.getElementById('deleteDayBtn');
    const addItemForm = document.getElementById('addItemForm');
    const addWeekForm = document.getElementById('addWeekForm');
    const addDayForm = document.getElementById('addDayForm');
    const deleteDayModal = document.getElementById('deleteDayModal');
    const deleteDayForm = document.getElementById('deleteDayForm');
    const deleteDayWeekSelect = document.getElementById('deleteDayWeekSelect');

    // Add Item button
    if (addItemBtn) {
        addItemBtn.addEventListener('click', function() {
            const modal = document.getElementById('addItemModal');
            if (modal) {
                modal.style.display = 'block';
                populateWeekDropdowns();
                const weekSelect = document.getElementById('weekSelect');
                if (weekSelect) {
                    populateDayDropdown(weekSelect.value);
                    weekSelect.addEventListener('change', function() {
                        populateDayDropdown(this.value);
                    });
                }
            }
        });
    }

    // Delete Item button
    if (deleteItemBtn) {
        deleteItemBtn.addEventListener('click', function() {
            const modal = document.getElementById('deleteItemModal');
            if (modal) {
                modal.style.display = 'block';
                populateWeekDropdowns();
                const weekSelect = document.getElementById('deleteWeekSelect');
                if (weekSelect) {
                    weekSelect.addEventListener('change', function() {
                        populateDeleteItems(this.value);
                    });
                }
            }
        });
    }

    // Add Week button
    if (addWeekBtn) {
        addWeekBtn.addEventListener('click', function() {
            const modal = document.getElementById('addWeekModal');
            if (modal) {
                modal.style.display = 'block';
            }
        });
    }

    // Delete Week button
    if (deleteWeekBtn) {
        console.log('Adding delete week button listener');
        deleteWeekBtn.addEventListener('click', function() {
            console.log('Delete week button clicked');
            const modal = document.getElementById('deleteWeekModal');
            if (modal) {
                modal.style.display = 'block';
                // Populate the dropdown immediately when modal opens
                populateWeekDropdowns();
            }
        });
    }

    // Add Day button
    if (addDayBtn) {
        addDayBtn.addEventListener('click', function() {
            const modal = document.getElementById('addDayModal');
            if (modal) {
                modal.style.display = 'block';
                populateWeekDropdowns();
            }
        });
    }

    // Delete Day button
    if (deleteDayBtn) {
        console.log('Adding delete day button listener');
        deleteDayBtn.addEventListener('click', function() {
            console.log('Delete day button clicked');
            if (deleteDayModal) {
                deleteDayModal.style.display = 'block';
                // Populate the week dropdown
                populateWeekDropdowns();
                // If there's a selected week, populate its days
                if (deleteDayWeekSelect && deleteDayWeekSelect.value) {
                    populateDayDropdown(deleteDayWeekSelect.value);
                }
            }
        });
    }

    // Form submissions
    if (addItemForm) {
        addItemForm.addEventListener('submit', addNewItem);
    }

    if (addWeekForm) {
        addWeekForm.addEventListener('submit', addNewWeek);
    }

    if (addDayForm) {
        addDayForm.addEventListener('submit', addNewDay);
    }

    if (deleteItemForm) {
        deleteItemForm.addEventListener('submit', deleteItem);
    }

    if (deleteWeekForm) {
        console.log('Adding delete week form listener');
        deleteWeekForm.addEventListener('submit', deleteWeek);
    }

    if (deleteDayForm) {
        console.log('Adding delete day form listener');
        deleteDayForm.addEventListener('submit', deleteDay);
    }

    // Close modals when clicking the X button
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modals when clicking cancel button
    document.querySelectorAll('.cancel').forEach(cancelBtn => {
        cancelBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Week selection change event
    if (deleteDayWeekSelect) {
        deleteDayWeekSelect.addEventListener('change', function() {
            console.log('Week selection changed:', this.value);
            if (this.value) {
                populateDayDropdown(this.value);
            }
        });
    }
});

// Function to populate delete items dropdown
function populateDeleteItems(weekId) {
    const deleteItemSelect = document.getElementById('deleteItemSelect');
    if (!deleteItemSelect) return;

    deleteItemSelect.innerHTML = '';
    const table = document.getElementById(weekId);
    if (!table) return;

    const items = table.querySelectorAll('tr[data-item-id]');
    items.forEach(item => {
        const option = document.createElement('option');
        option.value = item.getAttribute('data-item-id');
        option.textContent = item.querySelector('.topic').textContent;
        deleteItemSelect.appendChild(option);
    });
}

// Function to add new item
function addNewItem(event) {
    event.preventDefault();
    
    // Get form values
    const weekId = document.getElementById('weekSelect').value;
    const dayName = document.getElementById('daySelect').value;
    const time = document.getElementById('time').value;
    const topic = document.getElementById('topic').value;
    const type = document.getElementById('type').value;
    const notes = document.getElementById('notes').value;
    
    // Find the table and day section
    const table = document.getElementById(weekId);
    if (!table) {
        alert('Week not found!');
        return;
    }
    
    const daySection = table.querySelector(`tbody[data-day="${dayName}"]`);
    if (!daySection) {
        alert('Day section not found!');
        return;
    }
    
    // Create new row
    const newRow = document.createElement('tr');
    newRow.className = type;
    
    // Generate unique ID for the new item
    const itemId = `${weekId}-${dayName}-${Date.now()}`;
    
    // Create row content
    newRow.innerHTML = `
        <td>${dayName}</td>
        <td>${time}</td>
        <td class="topic">${topic}</td>
        <td class="completion">
            <input type="checkbox" id="checkbox-${itemId}">
        </td>
        <td class="notes">
            <textarea id="notes-${itemId}">${notes}</textarea>
        </td>
    `;
    
    // Add to the day section
    daySection.appendChild(newRow);
    
    // Add event listeners
    const checkbox = newRow.querySelector(`#checkbox-${itemId}`);
    const textarea = newRow.querySelector(`#notes-${itemId}`);
    
    if (checkbox) {
        checkbox.addEventListener('change', function() {
            saveData();
            updateProgress();
        });
    }
    
    if (textarea) {
        textarea.addEventListener('input', function() {
            saveData();
        });
    }
    
    // Update progress
    updateProgress();
    
    // Save data
    saveData();
    
    // Close modal and reset form
    const addItemModal = document.getElementById('addItemModal');
    if (addItemModal) {
        addItemModal.style.display = 'none';
    }
    document.getElementById('addItemForm').reset();
}

// Helper function to get day number
function getDayNumber(day) {
    const dayMap = {
        'monday': 1,
        'tuesday': 2,
        'wednesday': 3,
        'thursday': 4,
        'friday': 5,
        'saturday': 6,
        'sunday': 7
    };
    return dayMap[day] || 1;
}

// Function to delete selected item
function confirmDelete() {
    const week = deleteWeekSelect.value;
    const itemIndex = deleteItemSelect.value;
    
    const container = document.querySelector('.container');
    const weekSection = container.querySelector(`.${week}`);
    const items = weekSection.querySelectorAll('.topic');
    
    if (items[itemIndex]) {
        const row = items[itemIndex].parentElement;
        row.remove();
        
        // Save and update
        saveData();
        updateProgress();
    }
    
    closeDeleteModal();
}

// Add event listener for form submission
addItemForm.addEventListener('submit', addNewItem); 