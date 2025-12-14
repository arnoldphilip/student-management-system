// API endpoints
const API_BASE_URL = 'http://localhost/student-management/api';
const ENDPOINTS = {
    STUDENTS: '/students.php',
    STUDENT: '/students.php'
};

// DOM Elements
const addStudentBtn = document.getElementById('addStudentBtn');
const closeAddModal = document.getElementById('closeAddModal');
const closeEditModal = document.getElementById('closeEditModal');
const cancelAddBtn = document.getElementById('cancelAddBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const saveStudentBtn = document.getElementById('saveStudentBtn');
const updateStudentBtn = document.getElementById('updateStudentBtn');
const searchInput = document.getElementById('searchInput');
const batchFilter = document.getElementById('batchFilter');
const studentsTableBody = document.getElementById('studentsTableBody');
const addStudentModal = document.getElementById('addStudentModal');
const editStudentModal = document.getElementById('editStudentModal');
const toast = document.getElementById('toast');

// Form validation patterns
const VALIDATION_PATTERNS = {
    regNo: /^[A-Z0-9]{6,20}$/,
    name: /^[A-Za-z\s]{2,100}$/,
    phone: /^[0-9]{10,15}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    batch: /^[A-Z0-9]{2,20}$/
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
    loadBatches();
});

addStudentBtn.addEventListener('click', () => showModal(addStudentModal));
closeAddModal.addEventListener('click', () => hideModal(addStudentModal));
closeEditModal.addEventListener('click', () => hideModal(editStudentModal));
cancelAddBtn.addEventListener('click', () => hideModal(addStudentModal));
cancelEditBtn.addEventListener('click', () => hideModal(editStudentModal));

saveStudentBtn.addEventListener('click', handleAddStudent);
updateStudentBtn.addEventListener('click', handleUpdateStudent);
searchInput.addEventListener('input', handleSearch);
batchFilter.addEventListener('change', handleFilter);

// Modal Functions
function showModal(modal) {
    modal.style.display = 'block';
}

function hideModal(modal) {
    modal.style.display = 'none';
}

// Form Validation
function validateForm(formData) {
    const errors = [];

    if (!VALIDATION_PATTERNS.regNo.test(formData.regNo)) {
        errors.push('Registration number must be 6-20 alphanumeric characters');
    }

    if (!VALIDATION_PATTERNS.name.test(formData.name)) {
        errors.push('Name must be 2-100 alphabetic characters');
    }

    if (!VALIDATION_PATTERNS.phone.test(formData.phone)) {
        errors.push('Phone number must be 10-15 digits');
    }

    if (!VALIDATION_PATTERNS.email.test(formData.email)) {
        errors.push('Invalid email format');
    }

    if (!VALIDATION_PATTERNS.batch.test(formData.batch)) {
        errors.push('Batch must be 2-20 alphanumeric characters');
    }

    if (!formData.gender) {
        errors.push('Gender is required');
    }

    if (!formData.dob) {
        errors.push('Date of birth is required');
    }

    if (!formData.address.trim()) {
        errors.push('Address is required');
    }

    return errors;
}

// API Functions
async function loadStudents() {
    try {
        console.log('Fetching students from:', `${API_BASE_URL}${ENDPOINTS.STUDENTS}`);
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.STUDENTS}`);
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const students = await response.json();
        console.log('Received students:', students);
        renderStudents(students);
    } catch (error) {
        console.error('Error loading students:', error);
        showToast('Error loading students: ' + error.message, 'error');
    }
}

async function loadBatches() {
    try {
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.STUDENTS}`);
        const students = await response.json();
        const batches = [...new Set(students.map(s => s.batch))].sort();
        
        batchFilter.innerHTML = '<option value="">All Batches</option>';
        batches.forEach(batch => {
            const option = document.createElement('option');
            option.value = batch;
            option.textContent = batch;
            batchFilter.appendChild(option);
        });
    } catch (error) {
        showToast('Error loading batches', 'error');
    }
}

async function handleAddStudent() {
    const form = document.getElementById('addStudentForm');
    const formData = Object.fromEntries(new FormData(form));
    
    const errors = validateForm(formData);
    if (errors.length > 0) {
        showToast(errors.join('\n'), 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.STUDENTS}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            hideModal(addStudentModal);
            form.reset();
            loadStudents();
            showToast('Student added successfully', 'success');
        } else {
            throw new Error('Failed to add student');
        }
    } catch (error) {
        showToast('Error adding student', 'error');
    }
}

async function handleUpdateStudent() {
    const form = document.getElementById('editStudentForm');
    const formData = Object.fromEntries(new FormData(form));
    
    const errors = validateForm(formData);
    if (errors.length > 0) {
        showToast(errors.join('\n'), 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.STUDENT}/${formData.regNo}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            hideModal(editStudentModal);
            loadStudents();
            showToast('Student updated successfully', 'success');
        } else {
            throw new Error('Failed to update student');
        }
    } catch (error) {
        showToast('Error updating student', 'error');
    }
}

async function handleDeleteStudent(regNo) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${ENDPOINTS.STUDENT}/${regNo}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadStudents();
            showToast('Student deleted successfully', 'success');
        } else {
            throw new Error('Failed to delete student');
        }
    } catch (error) {
        showToast('Error deleting student', 'error');
    }
}

function handleEditStudent(student) {
    const form = document.getElementById('editStudentForm');
    Object.keys(student).forEach(key => {
        const input = form.elements[key];
        if (input) {
            input.value = student[key];
        }
    });
    showModal(editStudentModal);
}

// Search and Filter Functions
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const batch = batchFilter.value;
    filterStudents(searchTerm, batch);
}

function handleFilter() {
    const searchTerm = searchInput.value.toLowerCase();
    const batch = batchFilter.value;
    filterStudents(searchTerm, batch);
}

function filterStudents(searchTerm, batch) {
    const rows = studentsTableBody.getElementsByTagName('tr');
    
    Array.from(rows).forEach(row => {
        const cells = row.getElementsByTagName('td');
        const studentData = Array.from(cells).map(cell => cell.textContent.toLowerCase());
        const studentBatch = cells[6].textContent;
        
        const matchesSearch = studentData.some(data => data.includes(searchTerm));
        const matchesBatch = !batch || studentBatch === batch;
        
        row.style.display = matchesSearch && matchesBatch ? '' : 'none';
    });
}

// Render Functions
function renderStudents(students) {
    studentsTableBody.innerHTML = '';
    
    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.regNo}</td>
            <td>${student.name}</td>
            <td>${student.gender}</td>
            <td>${student.dob}</td>
            <td>${student.phone}</td>
            <td>${student.email}</td>
            <td>${student.batch}</td>
            <td>
                <button class="btn btn-primary" onclick="handleEditStudent(${JSON.stringify(student)})">Edit</button>
                <button class="btn btn-secondary" onclick="handleDeleteStudent('${student.regNo}')">Delete</button>
            </td>
        `;
        studentsTableBody.appendChild(row);
    });
}

// Toast Function
function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
} 