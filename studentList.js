let nameip = document.querySelector('#name');
let scoreip = document.querySelector('#score');
let table = document.querySelector('#display');
let search = document.querySelector('#search');
let name;
let score;
let students = [];
let localStorageValue = localStorage.getItem("students");
students = JSON.parse(localStorageValue) ?? []
displayStudents(students);
function takeInput(){
    name = nameip.value.trim();
    score = scoreip.value.trim();
    let obj = {
        "name":name,
        "score":score
    }
    students.push(obj);
    console.log(students);
    let tr = document.createElement('tr');
    let td1 = document.createElement('td');
    let td2 = document.createElement('td');
    td1.textContent = name;
    td2.textContent = score;
    tr.appendChild(td1);
    tr.appendChild(td2);
    table.appendChild(tr);
    localStorage.setItem("students",JSON.stringify(students));
    nameip.value=""
    scoreip.value=""
}

function sort(){
    students.sort((a,b)=>b.score-a.score);
    displayStudents(students);
}

search.addEventListener('input',()=>{
    const filtered = students.filter(student =>
    student.name.toLowerCase().includes(search.value.toLowerCase())
  );
  displayStudents(filtered);
})

function displayStudents(value){
    while (table.rows.length>1) {
    table.removeChild(table.lastChild);
    }
    for(let student of value){
    let tr = document.createElement('tr');
    let td1 = document.createElement('td');
    let td2 = document.createElement('td');
    td1.textContent = student.name;
    td2.textContent = student.score;
    tr.appendChild(td1);
    tr.appendChild(td2);
    table.appendChild(tr);
    }
}