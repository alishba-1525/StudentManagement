
let students = [];
let nextId = 1;

function addStudent() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();

    if (name === "" || roll === "") {
        alert("Please enter both name and roll number!");
        return;
    }

    students.push({
        id: nextId++,
        name: name,
        roll: roll
    });

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";

    displayStudents();
}

function displayStudents(list = students) {
    let ul = document.getElementById("studentList");
    ul.innerHTML = "";

    list.forEach(student => {
        let li = document.createElement("li");
        li.append(document.createTextNode(
            student.name + " - Roll No: " + student.roll + " "
        ));

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editStudent(student.id);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteStudent(student.id);

        li.append(editBtn, deleteBtn);
        ul.appendChild(li);
    });
}

function editStudent(id) {
    let student = students.find(s => s.id === id);

    let newName = prompt("Enter new name:", student.name);
    if (newName === null) return;

    let newRoll = prompt("Enter new roll number:", student.roll);
    if (newRoll === null) return;

    if (newName.trim() === "" || newRoll.trim() === "") {
        alert("Fields cannot be empty!");
        return;
    }

    student.name = newName.trim();
    student.roll = newRoll.trim();

    displayStudents();
}

function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    displayStudents();
}

function searchStudent() {
    let search = document.getElementById("search")
        .value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.roll.toLowerCase().includes(search)
    );

    displayStudents(filtered);
}
