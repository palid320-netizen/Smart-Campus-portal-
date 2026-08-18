/* ================= HOME ================= */

function showHome() {

    document
        .getElementById("homePage")
        .classList.remove("hidden");

    document
        .getElementById("loginPage")
        .classList.add("hidden");

    document
        .getElementById("dashboardPage")
        .classList.add("hidden");
}


/* ================= LOGIN PAGE ================= */

function showLogin() {

    document
        .getElementById("homePage")
        .classList.add("hidden");

    document
        .getElementById("loginPage")
        .classList.remove("hidden");

    document
        .getElementById("dashboardPage")
        .classList.add("hidden");
}


/* ================= LOGIN ================= */

function login() {

    const studentId =
        document.getElementById("studentId").value;

    const password =
        document.getElementById("password").value;

    const message =
        document.getElementById("loginMessage");


    /* YOUR LOGIN DETAILS */

    if (
        studentId === "chanda7585" &&
        password === "2007"
    ) {

        message.style.color = "green";

        message.innerText =
            "Login successful!";


        setTimeout(function() {

            document
                .getElementById("loginPage")
                .classList.add("hidden");

            document
                .getElementById("dashboardPage")
                .classList.remove("hidden");

        }, 500);


    } else {

        message.style.color = "red";

        message.innerText =
            "Invalid Student ID or Password.";

    }

}


/* ================= LOGOUT ================= */

function logout() {

    document
        .getElementById("dashboardPage")
        .classList.add("hidden");

    document
        .getElementById("homePage")
        .classList.remove("hidden");

    document
        .getElementById("studentId")
        .value = "";

    document
        .getElementById("password")
        .value = "";

}


/* ================= PROFILE ================= */

function showProfile() {

    document.getElementById("contentArea").innerHTML = `

        <h2>👤 Student Profile</h2>

        <p><b>Name:</b> Chanda Kumari</p>

        <p><b>Student ID:</b> chanda7585</p>

        <p><b>Course:</b> B.Sc. IT</p>

        <p><b>Department:</b> Information Technology</p>

    `;

}


/* ================= ATTENDANCE ================= */

function showAttendance() {

    document.getElementById("contentArea").innerHTML = `

        <h2>📊 Attendance</h2>

        <table class="info-table">

            <tr>
                <th>Subject</th>
                <th>Attendance</th>
            </tr>

            <tr>
                <td>Web Development</td>
                <td>85%</td>
            </tr>

            <tr>
                <td>Database Management</td>
                <td>82%</td>
            </tr>

            <tr>
                <td>Computer Networks</td>
                <td>88%</td>
            </tr>

        </table>

    `;

}


/* ================= TIMETABLE ================= */

function showTimetable() {

    document.getElementById("contentArea").innerHTML = `

        <h2>🕐 Class Timetable</h2>

        <table class="info-table">

            <tr>
                <th>Day</th>
                <th>Subject</th>
                <th>Time</th>
            </tr>

            <tr>
                <td>Monday</td>
                <td>Web Development</td>
                <td>10:00 AM</td>
            </tr>

            <tr>
                <td>Tuesday</td>
                <td>Database Management</td>
                <td>11:00 AM</td>
            </tr>

            <tr>
                <td>Wednesday</td>
                <td>Computer Networks</td>
                <td>10:00 AM</td>
            </tr>

            <tr>
                <td>Thursday</td>
                <td>Programming</td>
                <td>12:00 PM</td>
            </tr>

        </table>

    `;

}


/* ================= MARKS ================= */

function showMarks() {

    document.getElementById("contentArea").innerHTML = `

        <h2>📝 Examination Marks</h2>

        <table class="info-table">

            <tr>
                <th>Subject</th>
                <th>Marks</th>
            </tr>

            <tr>
                <td>Web Development</td>
                <td>82 / 100</td>
            </tr>

            <tr>
                <td>Database Management</td>
                <td>78 / 100</td>
            </tr>

            <tr>
                <td>Computer Networks</td>
                <td>85 / 100</td>
            </tr>

        </table>

    `;

}


/* ================= NOTICES ================= */

function showNotices() {

    document.getElementById("contentArea").innerHTML = `

        <h2>📢 College Notices</h2>

        <p>
            📌 Internal examination schedule will be
            announced soon.
        </p>

        <p>
            📌 Students are requested to check the portal
            regularly for updates.
        </p>

        <p>
            📌 Attendance records have been updated.
        </p>

    `;

}