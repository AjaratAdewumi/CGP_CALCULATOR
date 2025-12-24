let totalGradePoints = 0;
let totalUnits = 0;

document.querySelector(".add").addEventListener("click", Add_Records);

function Add_Records(){

    let input_Of_course = document.getElementById("input_course").value;
    let input_Of_Score = parseInt(document.getElementById("input_score").value);
    let input_Of_Unit = parseInt(document.getElementById("input_unit").value);

    if(!input_Of_course || isNaN(input_Of_Score) || isNaN(input_Of_Unit)){
        alert("Kindly fill each details correctly");
        return;
    }

    const gradePoint = getGradePoint(input_Of_Score, input_Of_Unit);

    totalGradePoints += gradePoint;
    totalUnits += input_Of_Unit;

    //call gpa
    updateGPA();

    // add course
    const li_course = document.createElement("li");
    li_course.textContent = input_Of_course;
    document.getElementById("cusa").appendChild(li_course);

    // add score
    const li_score = document.createElement("p");
    li_score.textContent = input_Of_Score;
    document.getElementById("score").appendChild(li_score);

    // add unit
    const li_unit = document.createElement("p");
    li_unit.textContent = input_Of_Unit;
    document.getElementById("unit").appendChild(li_unit);

    // add grade point
    const li_grade = document.createElement("p");
    li_grade.textContent = gradePoint;
    document.getElementById("grade").appendChild(li_grade);

    // clear input
    document.getElementById("input_course").value = "";
    document.getElementById("input_score").value = "";
    document.getElementById("input_unit").value = "";
}


function getGradePoint(score, unit){
    if(score >= 70) return 4 * unit;
    if(score >= 60) return 3 * unit;
    if(score >= 50) return 2 * unit;
    if(score >= 40) return 1 * unit;
    return 0;
}

function updateGPA(){
    let gpa = totalGradePoints / totalUnits;
    document.getElementById("gpa_value").textContent = gpa.toFixed(2);
}


// scale of 5.00GPA
let totalGradePoints1 = 0;
let totalUnits1 = 0;

document.querySelector(".add_details").addEventListener("click", Add_Records1);

function Add_Records1(){

    let input_Of_course1 = document.getElementById("input_course1").value;
    let input_Of_Score1 = parseInt(document.getElementById("input_score1").value);
    let input_Of_Unit1 = parseInt(document.getElementById("input_unit1").value);

    if(!input_Of_course1 || isNaN(input_Of_Score1) || isNaN(input_Of_Unit1)){
        alert("Record all the details perfectly");
        return;
    }

    const gradePoint1 = getGradePoint1(input_Of_Score1, input_Of_Unit1);

    totalGradePoints1 += gradePoint1;
    totalUnits1 += input_Of_Unit1;

    //call gpa
    updateGPA1();

    // add course
    const li_course1 = document.createElement("li");
    li_course1.textContent = input_Of_course1;
    document.getElementById("cusa1").appendChild(li_course1);

    // add score
    const li_score1 = document.createElement("p");
    li_score1.textContent = input_Of_Score1;
    document.getElementById("score1").appendChild(li_score1);

    // add unit
    const li_unit1 = document.createElement("p");
    li_unit1.textContent = input_Of_Unit1;
    document.getElementById("unit1").appendChild(li_unit1);

    // add grade point
    const li_grade1 = document.createElement("p");
    li_grade1.textContent = gradePoint1;
    document.getElementById("grade1").appendChild(li_grade1);

    // clear input
    document.getElementById("input_course1").value = "";
    document.getElementById("input_score1").value = "";
    document.getElementById("input_unit1").value = "";
}


function getGradePoint1(score1, unit1){
    if(score1 >= 70) return 5 * unit1;
    if(score1 >= 60) return 4 * unit1;
    if(score1 >= 50) return 3 * unit1;
    if(score1 >= 45) return 2 * unit1;
    if(score1 >= 40) return 1 * unit1;
    return 0;
}

function updateGPA1(){
    let Gpa = totalGradePoints1 / totalUnits1;
    document.getElementById("gpa_value1").textContent = Gpa.toFixed(2);
}


//switch
// const toggle = document.getElementsByClassName(".checkbox");
// const output = document.getElementById("gpa_value");

// toggle.addEventListener("change", () =>{
//     gpa_value.textContent = toggle.checked ? '5.00' : '0.00';
// });


document.querySelector(".switch").addEventListener("click", function(){
    document.querySelector(".calculate").classList.toggle("switch_case");
    document.querySelector(".calculateOf5").classList.toggle("switch_case");
    // alert('You are welcome to Calculate the CGP of your Choice')  
})