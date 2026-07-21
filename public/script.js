let editId = null;

loadStudents();

function saveStudent() {

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const course = document.getElementById("course").value;

    const student = { name, email, course };

    if (editId == null) {

        fetch("/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        })
            .then(res => res.text())
            .then(() => {

                loadStudents();

                clearForm();

            });

    }

    else {

        fetch("/students/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        })
            .then(res => res.text())
            .then(() => {

                editId = null;

                loadStudents();

                clearForm();

            });

    }

}

function loadStudents() {

    fetch("/students")

        .then(res => res.json())

        .then(data => {

            let rows = "";

            data.forEach(student => {

                rows += `

                <tr>

                <td>${student.id}</td>

                <td>${student.name}</td>

                <td>${student.email}</td>

                <td>${student.course}</td>

                <td>

                <button onclick="editStudent(${student.id},'${student.name}','${student.email}','${student.course}')">Edit</button>

                <button onclick="deleteStudent(${student.id})">Delete</button>

                </td>

                </tr>

                `;

            });

            document.getElementById("students").innerHTML = rows;

        });

}

function deleteStudent(id) {

    fetch("/students/" + id, {

        method: "DELETE"

    })

        .then(res => res.text())

        .then(() => {

            loadStudents();

        });

}

function editStudent(id, name, email, course) {

    editId = id;

    document.getElementById("name").value = name;

    document.getElementById("email").value = email;

    document.getElementById("course").value = course;

}

function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("course").value = "";

}