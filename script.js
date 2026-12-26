const students = [
  { name: "Aarav Sharma", marks: 88, class: "10th A", address: "12 MG Road, Raipur" },
  { name: "Priya Verma", marks: 94, class: "10th A", address: "45 Civil Lines, Raipur" },
  { name: "Rohan Patel", marks: 76, class: "10th B", address: "8 Shankar Nagar, Raipur" },
  { name: "Ananya Nair", marks: 91, class: "12th Science", address: "23 Devendra Nagar, Raipur" },
  { name: "Kabir Deshmukh", marks: 69, class: "12th Commerce", address: "104 Samta Colony, Raipur" },
  { name: "Meera Joshi", marks: 85, class: "9th C", address: "67 Pachpedi Naka, Raipur" },
  { name: "Nera Roshi", marks: 45, class: "11th B", address: "69 Motitalab, Raipur" },
  { name: "Meena Lois", marks: 95, class: "8th D", address: "4 sector" },
  { name: "Meer Sinshi", marks: 63, class: "9th C", address: "67 Pachpedi Naka, Raipur" }
];

const container= document.getElementById("studentCards");

const searched_input = document.getElementById("search_bar");

function renderCards(students){
  if (!students.length) {
    container.innerHTML = `<p class="empty-state">No matching student records found.</p>`;
    return;
  }
  const cards=students.map( (student)=>
       `
       <div class="cards">
        <h3>${student.name}</h3>
          <p><strong>Class:</strong> ${student.class}</p>
          <p><strong>Marks:</strong> ${student.marks}</p>
          <p><strong>Address:</strong> ${student.address}</p>
       </div>
        `
      ).join("");
          
    

    container.innerHTML = cards;

}

renderCards(students);

searched_input.addEventListener("input", (event)=>{
  const query=event.target.value.trim().toLowerCase();

  const filtered_search = students.filter((student)=>student.name.toLowerCase().startsWith(query))

  renderCards(filtered_search);
});

