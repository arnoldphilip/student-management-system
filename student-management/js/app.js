// Global variables
let students = [];
let currentStudent = null;

// DOM Elements
const studentsTableBody = document.getElementById('studentsTableBody');
const searchInput = document.getElementById('searchInput');
const batchFilter = document.getElementById('batchFilter');
const addStudentBtn = document.getElementById('addStudentBtn');
const saveStudentBtn = document.getElementById('saveStudentBtn');
const updateStudentBtn = document.getElementById('updateStudentBtn');
const cancelAddBtn = document.getElementById('cancelAddBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const closeAddModal = document.getElementById('closeAddModal');
const closeEditModal = document.getElementById('closeEditModal');
const addStudentModal = document.getElementById('addStudentModal');
const editStudentModal = document.getElementById('editStudentModal');
const addStudentForm = document.getElementById('addStudentForm');
const editStudentForm = document.getElementById('editStudentForm');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
    setupEventListeners();
});

function setupEventListeners() {
    // Search and filter
    searchInput.addEventListener('input', filterStudents);
    batchFilter.addEventListener('change', filterStudents);
    
    // Modal buttons
    addStudentBtn.addEventListener('click', () => {
        addStudentForm.reset();
        showModal(addStudentModal);
    });
    
    // Close buttons
    document.querySelectorAll('[data-bs-dismiss="modal"]').forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            hideModal(modal);
        });
    });
    
    // Form submissions
    saveStudentBtn.addEventListener('click', handleAddStudent);
    document.getElementById('updateStudentBtn').addEventListener('click', handleUpdateStudent);
    
    // Excel buttons
    document.getElementById('importExcelBtn').addEventListener('click', handleImportExcel);
    document.getElementById('exportExcelBtn').addEventListener('click', handleExportExcel);
    
    // Close modals when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            hideModal(event.target);
        }
    });
}

// Load students from API
async function loadStudents() {
    try {
        const response = await fetch('api/students.php');
        if (!response.ok) {
            const errorData = await response.json();
            console.error('API Error:', errorData);
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorData.message || 'Unknown error'}`);
        }
        const data = await response.json();
        console.log('API Response:', data);
        
        if (!Array.isArray(data)) {
            console.error('Expected array from API but got:', data);
            showToast('Error: Invalid data format from server', 'error');
            return;
        }
        
        students = data;
        renderStudents(students);
        updateBatchFilter();
    } catch (error) {
        console.error('Error loading students:', error);
        showToast('Error loading students: ' + error.message, 'error');
    }
}

// Render students in table
function renderStudents(studentsToRender) {
    studentsTableBody.innerHTML = '';
    
    // Ensure studentsToRender is an array
    if (!Array.isArray(studentsToRender)) {
        console.error('Expected array but got:', studentsToRender);
        return;
    }
    
    if (studentsToRender.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="10" class="text-center">No students found</td>';
        studentsTableBody.appendChild(row);
        return;
    }
    
    studentsToRender.forEach(student => {
        const row = createTableRow(student);
        studentsTableBody.appendChild(row);
    });
}

// Filter students
function filterStudents() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedBatch = batchFilter.value;
    
    const filteredStudents = students.filter(student => {
        const matchesSearch = 
            student.name.toLowerCase().includes(searchTerm) ||
            student.student_id.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm);
        
        const matchesBatch = !selectedBatch || student.batch === selectedBatch;
        
        return matchesSearch && matchesBatch;
    });
    
    renderStudents(filteredStudents);
}

// Update batch filter options
function updateBatchFilter() {
    const batches = [...new Set(students.map(student => student.batch))];
    batchFilter.innerHTML = '<option value="">All Batches</option>';
    
    batches.forEach(batch => {
        const option = document.createElement('option');
        option.value = batch;
        option.textContent = batch;
        batchFilter.appendChild(option);
    });
}

// Show modal
function showModal(modal) {
    modal.style.display = 'block';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = '17px';
}

// Hide modal
function hideModal(modal) {
    modal.style.display = 'none';
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    document.body.style.paddingRight = '0';
}

// Function to create table row
function createTableRow(student) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${student.reg_no}</td>
        <td>${student.name}</td>
        <td>${student.department}</td>
        <td>${student.section}</td>
        <td>${student.gender}</td>
        <td>${student.dob}</td>
        <td>${student.phone}</td>
        <td>${student.email}</td>
        <td>${student.batch}</td>
        <td>
            <button class="btn btn-sm btn-primary" onclick="editStudent(${student.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
    `;
    return tr;
}

// Function to populate edit form
function populateEditForm(student) {
    const form = document.getElementById('editStudentForm');
    form.querySelector('[name="id"]').value = student.id;
    form.querySelector('[name="reg_no"]').value = student.reg_no;
    form.querySelector('[name="name"]').value = student.name;
    form.querySelector('[name="department"]').value = student.department;
    form.querySelector('[name="section"]').value = student.section;
    form.querySelector('[name="gender"]').value = student.gender;
    form.querySelector('[name="dob"]').value = student.dob;
    form.querySelector('[name="phone"]').value = student.phone;
    form.querySelector('[name="email"]').value = student.email;
    form.querySelector('[name="batch"]').value = student.batch;
}

// Function to validate student data
function validateStudentData(data) {
    // Validate Reg No (14 digits)
    if (!/^\d{14}$/.test(data.reg_no)) {
        throw new Error('Registration number must be exactly 14 digits');
    }

    // Validate Department (max 4 letters)
    if (!/^[A-Za-z]{1,4}$/.test(data.department)) {
        throw new Error('Department must be 1-4 letters');
    }

    // Validate Section (A-D)
    if (!['A', 'B', 'C', 'D'].includes(data.section)) {
        throw new Error('Section must be A, B, C, or D');
    }

    // Validate Gender
    if (!['MALE', 'FEMALE', 'OTHER'].includes(data.gender)) {
        throw new Error('Invalid gender');
    }

    // Validate Batch (last 2 digits of year)
    const currentYear = new Date().getFullYear();
    const lastTwoDigits = currentYear.toString().slice(-2);
    if (!/^\d{2}$/.test(data.batch) || parseInt(data.batch) > parseInt(lastTwoDigits)) {
        throw new Error('Batch must be valid last 2 digits of year');
    }

    return true;
}

// Function to handle add student
async function handleAddStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(addStudentForm);
    const studentData = Object.fromEntries(formData.entries());
    
    try {
        validateStudentData(studentData);
        
        const response = await fetch('api/students.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(studentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Student added successfully', 'success');
            hideModal(addStudentModal);
            addStudentForm.reset();
            loadStudents();
        } else {
            showToast(data.message || 'Error adding student', 'error');
        }
    } catch (error) {
        showToast('Error adding student: ' + error.message, 'error');
    }
}

// Function to handle update student
async function handleUpdateStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(editStudentForm);
    const studentData = Object.fromEntries(formData.entries());
    const id = studentData.id;
    delete studentData.id;
    
    try {
        validateStudentData(studentData);
        
        const response = await fetch(`api/students.php?id=${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(studentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Student updated successfully', 'success');
            hideModal(editStudentModal);
            loadStudents();
        } else {
            showToast(data.message || 'Error updating student', 'error');
        }
    } catch (error) {
        showToast('Error updating student: ' + error.message, 'error');
    }
}

// Edit student
async function editStudent(regNo) {
    const student = students.find(s => s.student_id === regNo);
    if (!student) return;
    
    currentStudent = student;
    
    // Fill form with student data
    populateEditForm(student);
    
    showModal(editStudentModal);
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    try {
        const response = await fetch(`api/students.php?id=${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Student deleted successfully', 'success');
            loadStudents();
        } else {
            showToast(data.message, 'error');
        }
    } catch (error) {
        showToast('Error deleting student: ' + error.message, 'error');
    }
}

// Handle Excel Import
function handleImportExcel() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls';
    
    input.onchange = async function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            console.log('Reading Excel file:', file.name);
            const data = await file.arrayBuffer();
            const workbook = XLSX.read(data);
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);
            
            console.log('Excel data:', jsonData);
            
            // Process each row
            let successCount = 0;
            let errorCount = 0;
            
            for (const row of jsonData) {
                try {
                    // Map Excel columns to database fields
                    const studentData = {
                        reg_no: String(row['Reg No'] || row['Registration Number'] || '').padStart(14, '0'),
                        name: String(row['Name'] || ''),
                        department: String(row['Department'] || '').toUpperCase().substring(0, 4),
                        section: String(row['Section'] || '').toUpperCase(),
                        gender: String(row['Gender'] || '').toUpperCase(),
                        dob: row['Date of Birth'] || row['DOB'] || '',
                        phone: String(row['Phone'] || row['Phone Number'] || ''),
                        email: String(row['Email'] || row['Email Address'] || ''),
                        batch: String(row['Batch'] || '').padStart(2, '0')
                    };
                    
                    console.log('Processing student:', studentData);
                    
                    // Validate required fields
                    if (!studentData.reg_no || !studentData.name || !studentData.department || 
                        !studentData.section || !studentData.gender || !studentData.dob || 
                        !studentData.phone || !studentData.email || !studentData.batch) {
                        throw new Error('Missing required fields');
                    }
                    
                    const response = await fetch('api/students.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(studentData)
                    });
                    
                    const result = await response.json();
                    console.log('API Response:', result);
                    
                    if (!response.ok) {
                        throw new Error(result.message || 'Failed to import student');
                    }
                    
                    successCount++;
                } catch (error) {
                    console.error('Error importing student:', error);
                    errorCount++;
                }
            }
            
            showToast(`Import completed: ${successCount} successful, ${errorCount} failed`, 
                errorCount === 0 ? 'success' : 'error');
            
            // Reload students after import
            await loadStudents();
        } catch (error) {
            console.error('Error processing Excel file:', error);
            showToast('Error importing Excel file: ' + error.message, 'error');
        }
    };
    
    input.click();
}

// Handle Excel Export
async function handleExportExcel() {
    try {
        const response = await fetch('api/students.php');
        if (!response.ok) {
            throw new Error('Failed to fetch students');
        }
        
        const students = await response.json();
        
        // Prepare data for Excel
        const excelData = students.map(student => ({
            'Reg No': student.reg_no,
            'Name': student.name,
            'Department': student.department,
            'Section': student.section,
            'Gender': student.gender,
            'Date of Birth': student.dob,
            'Phone': student.phone,
            'Email': student.email,
            'Batch': student.batch
        }));
        
        // Create workbook
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');
        
        // Save file
        XLSX.writeFile(workbook, 'students.xlsx');
        showToast('Excel file exported successfully', 'success');
    } catch (error) {
        console.error('Error exporting Excel file:', error);
        showToast('Error exporting Excel file: ' + error.message, 'error');
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
} 