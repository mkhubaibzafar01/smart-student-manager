const theme      = document.getElementById('theme-toggle')
const totalCount = document.getElementById('total-count')
const searchInput= document.getElementById('search-input')
const name       = document.getElementById('name-input')
const course     = document.getElementById('course-input')
const age        = document.getElementById('age-input')
const addBtn     = document.getElementById('add-btn')
const emptyMsg   = document.getElementById('empty-msg')
const studentsAll= document.getElementById('student-list')

theme.addEventListener('click', () => {
    console.log("Theme Clicked")
})

let students = []

addBtn.addEventListener('click', () => {
    const nameVal = name.value
    const ageVal = age.value
    const courseVal = course.value
    
    const newStudent = {
        name: nameVal,
        age: ageVal,
        course: courseVal,
        status: "Active",
        id: Date.now()     
    }
        students.push(newStudent)
        console.log(students)
        renderStudent();
        name.value = ""
        age.value = ""
        course.value = ""
})
function renderStudent() {
            studentsAll.innerHTML = ""
            students.forEach(student => {
               studentsAll.innerHTML += `
               <div class='student-card'>
              <h3>${student.name}</h3> 
              <p>${student.age}</p> 
               <p>${student.course}</p>
               <button class="btn-edit">Edit</button>
               <button class="btn-delete">Delete</button>
               <button class="btn-complete">Complete</button>
               </div>
               `
               totalCount.innerText = students.length
               if(students.length === 0){
                emptyMsg.style.display = "block";
               }else {
                      emptyMsg.style.display = "none";
               }
            })
            
        }