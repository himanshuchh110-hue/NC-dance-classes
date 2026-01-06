document.getElementById('year').textContent = new Date().getFullYear();

const classes = [
  {title:'Beginner Ballet', desc:'Basics of ballet technique', level:'Beginner', price:'$10', img:'images/class-ballet.jpg'},
  {title:'Hip-Hop Groove', desc:'Street styles and grooves', level:'All levels', price:'$12', img:'images/class-hiphop.jpg'},
  {title:'Contemporary', desc:'Release and flow', level:'Intermediate', price:'$12', img:'images/class-contemporary.jpg'}
];

const teachers = [
  {name:'Ava Martin', bio:'Ballet & contemporary teacher', img:'images/teacher-ava.jpg'},
  {name:'Liam Chen', bio:'Hip-hop choreographer', img:'images/teacher-liam.jpg'}
];

function renderClasses(){
  const el = document.getElementById('classesList');
  el.innerHTML = classes.map(c=>`
    <div class="card fade-in">
      <img src="${c.img}" alt="${c.title} photo" onerror="this.style.display='none'">
      <h4>${c.title}</h4>
      <p class="muted">${c.desc}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:.6rem">
        <span class="badge">${c.level}</span>
        <strong>${c.price}</strong>
      </div>
    </div>
  `).join('');
}

function renderTeachers(){
  const el=document.getElementById('teachersList');
  el.innerHTML = teachers.map(t=>`
    <div class="teacher fade-in">
      <div class="avatar">${t.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
      <h4>${t.name}</h4>
      <p class="muted">${t.bio}</p>
    </div>
  `).join('');
}

function renderSchedule(){
  const times = ['6:00','7:00','8:00'];
  const tbody = document.getElementById('scheduleBody');
  tbody.innerHTML = times.map(time=>{
    const row = [`<td>${time}</td>`];
    for(let d=0;d<5;d++) row.push('<td>-</td>');
    return `<tr>${row.join('')}</tr>`;
  }).join('');
}

renderClasses();renderTeachers();renderSchedule();

// mobile menu
const menuToggle = document.getElementById('menuToggle');
menuToggle.addEventListener('click', ()=>{
  const nav = document.querySelector('.nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// contact form stub
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  document.getElementById('contactMessage').textContent = 'Thanks, ' + (data.get('name')||'there') + '! We will reply to ' + data.get('email');
  form.reset();
});
