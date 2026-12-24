
// =================================
// HOSPITAL MANAGEMENT SYSTEM
// JAVASCRIPT
// =================================

// CHECK LOGIN STATUS

function checkLogin() {
    const page = window.location.pathname.split("/").pop();

    if (
        page !== "login.html" &&
        !sessionStorage.getItem("hospitalAdmin")
    ) {
        window.location.href = "login.html";
    }
}

checkLogin();


// =================================
// ADMIN LOGIN
// =================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        const accounts = JSON.parse(
            localStorage.getItem("hospitalAccounts") || "[]"
        );

        const validAccount = accounts.find(account =>
            account.username === username &&
            account.password === password
        );

        const demoAccount =
            username === "admin" && password === "1234";

        if (validAccount || demoAccount) {

            sessionStorage.setItem("hospitalAdmin", "true");

            window.location.href = "dashboard.html";

        } else {

            document.getElementById("loginMessage").textContent =
                "Invalid Username or Password!";
        }
    });
}



// =================================
// LOGOUT
// =================================

function logout() {

    sessionStorage.removeItem("hospitalAdmin");

    window.location.href = "login.html";
}

// =================================
// ADMIN SIGN UP
// =================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("adminName").value.trim();
        const username = document.getElementById("newUsername").value.trim();
        const email = document.getElementById("adminEmail").value.trim();
        const password = document.getElementById("newPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        const accounts = JSON.parse(
            localStorage.getItem("hospitalAccounts") || "[]"
        );

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        if (username.toLowerCase() === "admin") {
            alert("This username is reserved!");
            return;
        }

        if (accounts.some(a =>
            a.username.toLowerCase() === username.toLowerCase() ||
            a.email.toLowerCase() === email.toLowerCase()
        )) {
            alert("Username or Email already exists!");
            return;
        }

        accounts.push({name, username, email, password});

        localStorage.setItem(
            "hospitalAccounts",
            JSON.stringify(accounts)
        );

        alert("Account Created Successfully!");

        window.location.href = "login.html";
    });
}


// =================================
// DOCTOR MANAGEMENT
// =================================

let doctors = JSON.parse(
    localStorage.getItem("hospitalDoctors") || "[]"
); 

function saveDoctors() {

    localStorage.setItem(
        "hospitalDoctors",
        JSON.stringify(doctors)
    );
}

const doctorForm = document.getElementById("doctorForm");

if (doctorForm) {

    doctorForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const doctor = {

            id: String(Date.now()),

            name: document.getElementById("doctorName").value.trim(),

            specialization: document.getElementById("specialization").value,

            phone: document.getElementById("doctorPhone").value.trim(),

            email: document.getElementById("doctorEmail").value.trim(),

            qualification: document.getElementById("qualification").value.trim(),

            availability: document.getElementById("availability").value
        };

        doctors.push(doctor);

        saveDoctors();

        doctorForm.reset();

        displayDoctors();

        alert("Doctor Added Successfully!");
    });
}


// DISPLAY DOCTORS

function displayDoctors(search = "") {

    const list = document.getElementById("doctorList");

    if (!list) return;

    list.innerHTML = "";

    const filtered = doctors.filter(d =>
        [
            d.name, d.specialization, d.phone,
            d.email, d.qualification
        ].some(value => value.toLowerCase().includes(search.toLowerCase()))
    );

    document.getElementById("doctorEmptyMessage").hidden =
        filtered.length !== 0;

    filtered.forEach(doctor => {

        const row = document.createElement("tr");

        const values = [
            doctor.id.slice(-6),
            doctor.name,
            doctor.specialization,
            doctor.phone,
            doctor.email,
            doctor.qualification,
            doctor.availability
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;

            row.appendChild(cell);
        });

        const action = document.createElement("td");

        const del = document.createElement("button");

        del.textContent = "Delete";
        del.className = "action-btn delete-btn";

        del.addEventListener("click", () => {

            if (confirm("Delete this doctor?")) {

                doctors = doctors.filter(d => d.id !== doctor.id);

                saveDoctors();

                displayDoctors();
            }
        });

        action.appendChild(del);
        row.appendChild(action);

        list.appendChild(row);
    });
}


// DOCTOR SEARCH

const doctorSearch = document.getElementById("searchDoctor");

if (doctorSearch) {

    doctorSearch.addEventListener("input", function() {

        displayDoctors(this.value.trim());
    });
}


// =================================
// TEST REPORT MANAGEMENT
// =================================

let reports = JSON.parse(
    localStorage.getItem("hospitalReports") || "[]"
);

function saveReports() {

    localStorage.setItem(
        "hospitalReports",
        JSON.stringify(reports)
    );
}


// LOAD PATIENTS IN REPORT FORM

function loadReportPatients() {

    const select = document.getElementById("reportPatient");

    if (!select) return;

    const selected = select.value;

    select.innerHTML = '<option value="">Select Patient</option>';

    patients.forEach(patient => {

        const option = document.createElement("option");

        option.value = patient.id;
        option.textContent = patient.name + " (" + patient.id.slice(-6) + ")";

        select.appendChild(option);
    });

    select.value = selected;
}

loadReportPatients();


// ADD TEST REPORT

const reportForm = document.getElementById("reportForm");

if (reportForm) {

    reportForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const patientId =
            document.getElementById("reportPatient").value;

        const patient = patients.find(p => p.id === patientId);

        if (!patient) {
            alert("Please register the patient first!");
            return;
        }

        const report = {

            id: String(Date.now()),

            patientId: patient.id,

            patientName: patient.name,

            testName: document.getElementById("testName").value,

            testDate: document.getElementById("testDate").value,

            status: document.getElementById("reportStatus").value,

            result: document.getElementById("testResult").value.trim(),

            doctor: document.getElementById("reportDoctor").value.trim()
        };

        reports.push(report);

        saveReports();

        reportForm.reset();

        displayReports();

        alert("Test Report Added Successfully!");
    });
}


// DISPLAY REPORTS

function displayReports(search = "") {

    const list = document.getElementById("reportList");

    if (!list) return;

    list.innerHTML = "";

    const filtered = reports.filter(r => {

        const text = [
            r.patientName, r.testName,
            r.status, r.doctor, r.id
        ].join(" ").toLowerCase();

        return text.includes(search.toLowerCase());
    });

    document.getElementById("reportEmptyMessage").hidden =
        filtered.length !== 0;

    filtered.forEach(report => {

        const row = document.createElement("tr");

        const values = [
            report.id.slice(-6),
            report.patientName,
            report.testName,
            report.testDate,
            report.status,
            report.result,
            report.doctor
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 4) {
                cell.className = report.status === "Completed"
                    ? "status-completed"
                    : "status-pending";
            }

            row.appendChild(cell);
        });

        const action = document.createElement("td");

        const del = document.createElement("button");

        del.textContent = "Delete";
        del.className = "action-btn delete-btn";

        del.addEventListener("click", () => {

            if (confirm("Delete this report?")) {

                reports = reports.filter(r => r.id !== report.id);

                saveReports();

                displayReports();
                // DASHBOARD COUNT UPDATE
function updateDashboard() {
  const totalDoctorsEl = document.getElementById("totalDoctors");
  if (totalDoctorsEl) {
    totalDoctorsEl.textContent = doctors.length;
  }

  const totalPatientsEl = document.getElementById("totalPatients");
  if (totalPatientsEl) {
    totalPatientsEl.textContent = patients.length;
  }
}

updateDashboard();
            }
        });

        action.appendChild(del);

        row.appendChild(action);

        list.appendChild(row);
    });
}


// REPORT SEARCH

const reportSearch = document.getElementById("searchReport");

if (reportSearch) {

    reportSearch.addEventListener("input", function() {

        displayReports(this.value.trim());
    });
}


// INITIAL DISPLAY

displayDoctors();  

displayReports();



// =================================
// PATIENT DATA STORAGE
// =================================

let patients = JSON.parse(
    localStorage.getItem("hospitalPatients") || "[]"
);

function savePatients() {

    localStorage.setItem(
        "hospitalPatients",
        JSON.stringify(patients)
    );
}


// =================================
// PATIENT REGISTRATION
// =================================

const patientForm = document.getElementById("patientForm");

if (patientForm) {

    patientForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const editId =
            document.getElementById("editId").value;

        const patientData = {

            id: editId || String(Date.now()),

            name: document.getElementById("pname").value.trim(),

            age: document.getElementById("age").value,

            gender: document.getElementById("gender").value,

            phone: document.getElementById("phone").value.trim(),

            address: document.getElementById("address").value.trim(),

            department: document.getElementById("department").value
        };

        if (editId) {

            patients = patients.map(patient =>
                patient.id === editId ? patientData : patient
            );

            alert("Patient Updated Successfully!");

        } else {

            patients.push(patientData);

            alert("Patient Added Successfully!");
        }

        savePatients();

        resetPatientForm();

        displayPatients();

        displayDashboard();
    });
}


// =================================
// DISPLAY PATIENTS
// =================================

function displayPatients(searchText = "") {

    const list = document.getElementById("patientList");

    if (!list) return;

    list.innerHTML = "";

    const filteredPatients = patients.filter(patient => {

        const search = searchText.toLowerCase();

        return (
            patient.name.toLowerCase().includes(search) ||
            patient.phone.toLowerCase().includes(search) ||
            patient.department.toLowerCase().includes(search) ||
            patient.id.toLowerCase().includes(search)
        );
    });

    document.getElementById("emptyMessage").hidden =
        filteredPatients.length !== 0;

    filteredPatients.forEach(patient => {

        const row = document.createElement("tr");

        const values = [
            patient.id.slice(-6),
            patient.name,
            patient.age,
            patient.gender,
            patient.phone,
            patient.address,
            patient.department
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "action-btn edit-btn";

        editButton.addEventListener("click", () => {
            editPatient(patient.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "action-btn delete-btn";

        deleteButton.addEventListener("click", () => {
            deletePatient(patient.id);
        });

        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        list.appendChild(row);
    });
}


// =================================
// EDIT PATIENT
// =================================

function editPatient(id) {

    const patient = patients.find(p => p.id === id);

    if (!patient) return;

    document.getElementById("editId").value = patient.id;

    document.getElementById("pname").value = patient.name;

    document.getElementById("age").value = patient.age;

    document.getElementById("gender").value = patient.gender;

    document.getElementById("phone").value = patient.phone;

    document.getElementById("address").value = patient.address;

    document.getElementById("department").value =
        patient.department;

    document.getElementById("formTitle").textContent =
        "Edit Patient Information";

    document.getElementById("saveButton").textContent =
        "Update Patient";

    document.getElementById("cancelButton").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =================================
// DELETE PATIENT
// =================================

function deletePatient(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (confirmDelete) {

        patients = patients.filter(patient => patient.id !== id);

        savePatients();

        displayPatients();

        displayDashboard();

        alert("Patient Deleted Successfully!");
    }
}


// =================================
// RESET PATIENT FORM
// =================================

function resetPatientForm() {

    if (!patientForm) return;

    patientForm.reset();

    document.getElementById("editId").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Patient";

    document.getElementById("saveButton").textContent =
        "Add Patient";

    document.getElementById("cancelButton").hidden = true;
}


// =================================
// SEARCH PATIENT
// =================================

const searchInput = document.getElementById("searchPatient");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        displayPatients(this.value.trim());
    });
}


// =================================
// DASHBOARD DATA
// =================================

function displayDashboard() {

    const total = document.getElementById("totalPatients");

    const recent = document.getElementById("recentPatients");

    if (!total || !recent) return;

    total.textContent = patients.length;

    recent.innerHTML = "";

    const recentPatients = [...patients].slice(-5).reverse();

    recentPatients.forEach(patient => {

        const row = document.createElement("tr");

        const values = [
            patient.id.slice(-6),
            patient.name,
            patient.age,
            patient.gender,
            patient.phone
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        recent.appendChild(row);
    });
}


// =================================
// INITIALIZE PAGES
// =================================

displayPatients();

displayDashboard();

function checkLogin() {

    const page = window.location.pathname.split("/").pop();

    const publicPages = ["login.html", "signup.html"];

    if (
        !publicPages.includes(page) &&
        !sessionStorage.getItem("hospitalAdmin")
    ) {
        window.location.href = "login.html";
    }
}

checkLogin();

