const display = document.getElementById('display');
const displayPlayer = document.getElementById('displayPlayer');
const homeTManager = document.getElementById('homeTManager');
const awayTManager = document.getElementById('awayTManager');
const homePlayersDiv = document.getElementById('homePlayersDiv');
const awayPlayersDiv = document.getElementById('awayPlayersDiv');

let homeFormation = '';
let awayFormation = '';
let homePlayers = [];
let awayPlayers = [];

// Map of positions to coordinates on pitch
const positionMap = {
  GK: { top: 90, left: 50 },

  LB: { top: 70, left: 17 },
  CB: [{ top: 70, left: 35 }, { top: 70, left: 65 }, { top: 70, left: 50 } ],
  RB: { top: 70, left: 80 },

  DMF: { top: 55, left: 50 },
  CMF: [{ top: 46.5, left: 30 }, { top: 46.5, left: 67 }],
  AMF: { top: 33, left: 50 },

  LMF: { top: 50, left: 17 },
  RMF: { top: 50, left: 80 },

  LWF: { top: 25, left: 20 },
  RWF: { top: 25, left: 75 },
  SF: { top: 12, left: 50 },
  SS: { top: 20, left: 45 }
};

// Manager Home
const createManagerH = () => {
  const name = homeManagerName.value;
  const age = homeManagerAge.value;
  const team = homeTeamName.value;
  const formation = homeFormationType.value;
  const file = homeManagerImage.files[0];
  if (name && age && team && formation && file) {
    homeFormation = formation;
    const reader = new FileReader();
    reader.onload = e => {
      homeTManager.innerHTML = `
        <div style="background:#1e3c72; color:#fff; padding:1rem; border-radius:1rem;">
          <img src="${e.target.result}" style="width:60px;height:60px;border-radius:50%;">
          <h3>${team}</h3>
          <p>Manager: ${name} (${age})</p>
          <p>Formation: ${formation}</p>
        </div>`;
      // Save coach to localStorage
      let coaches = JSON.parse(localStorage.getItem('coaches') || '[]');
      coaches.push({ img: e.target.result, name, age, team, formation });
      localStorage.setItem('coaches', JSON.stringify(coaches));
    }
    reader.readAsDataURL(file);
  }else {
        alert("Please fill all fields for Home Manager");
    }
}

// Manager Away
const createManagerA = () => {
  const name = awayManagerName.value;
  const age = awayManagerAge.value;
  const team = awayTeamName.value;
  const formation = awayFormationType.value;
  const file = awayManagerImage.files[0];
  if (createManagerA.length >= 1) {
    alert("Only 1 Away Manager allowed");
    return;
  }
  if (name && age && team && formation && file) {
    awayFormation = formation;
    const reader = new FileReader();
    reader.onload = e => {
      awayTManager.innerHTML = `
        <div style="background:#1e3c72;color:#fff;padding:1rem;border-radius:1rem;">
          <img src="${e.target.result}" style="width:60px;height:60px;border-radius:50%;">
          <h3>${team}</h3>
          <p>Manager: ${name} (${age})</p>
          <p>Formation: ${formation}</p>
        </div>`;
      // Save coach to localStorage
      let coaches = JSON.parse(localStorage.getItem('coaches') || '[]');
      coaches.push({ img: e.target.result, name, age, team, formation });
      localStorage.setItem('coaches', JSON.stringify(coaches));
    }
    reader.readAsDataURL(file);
  }else {
        alert("Please fill all fields for Away Manager");
    }
}

// Player Home
const createPH = () => {
  if (homePlayers.length >= 11) {
    alert("Maximum 11 players allowed for Home team");
    return;
  }
  const name = homePlayerName.value;
  const age = homePlayerAge.value;
  const jersey = homeJerseyNumber.value;
  const pos = homePlayerPosition.value;
  const file = homePlayerImage.files[0];

  if (pos === "GK" && homePlayers.some(p => p.pos === "GK")) {
    alert("Only 1 Goalkeeper allowed");
    return;
  }

  if (pos === "RB" && homePlayers.some(p => p.pos === "RB")) {
    alert("Only 1 RB allowed");
    return;
  }

  if (pos === "LB" && homePlayers.some(p => p.pos === "LB")) {
    alert("Only 1 LB allowed");
    return;
  }

  if (pos === "LMF" && homePlayers.some(p => p.pos === "LMF")) {
    alert("Only 1 LMF allowed");
    return;
  }

  if (pos === "RMF" && homePlayers.some(p => p.pos === "RMF")) {
    alert("Only 1 RMF allowed");
    return;
  }

  if (pos === "LWF" && homePlayers.some(p => p.pos === "LWF")) {
    alert("Only 1 LWF allowed");
    return;
  }

  if (pos === "RWF" && homePlayers.some(p => p.pos === "RWF")) {
    alert("Only 1 RWF allowed");
    return;
  }

  if (name && age && jersey && pos && file) {
    const reader = new FileReader();
    reader.onload = e => {
      homePlayers.push({ name, age, jersey, pos, img: e.target.result, team: homeTeamName.value });
      document.getElementById('displayPlayer').style.display = "flex";
      // homePlayersDiv.style.display = "block";
      showHomePlayers();
      // Reset form fields
      homePlayerName.value = '';
      homePlayerAge.value = '';
      homeJerseyNumber.value = '';
      homePlayerPosition.value = '';
      homePlayerImage.value = '';
      // Save player to localStorage
      let players = JSON.parse(localStorage.getItem('players') || '[]');
      players.push({ img: e.target.result, name, age, jersey, pos, team: homeTeamName.value });
      localStorage.setItem('players', JSON.stringify(players));
    }
    reader.readAsDataURL(file);
  } else {
    alert("Please fill all fields for Home Player");
  }
}

// Player Away
const createPA = () =>{
  if (awayPlayers.length >= 11) {
    alert("Maximum 11 players allowed for Away team");
    return;
  }
  const name = awayPlayerName.value;
  const age = awayPlayerAge.value;
  const jersey = awayJerseyNumber.value;
  const pos = awayPlayerPosition.value;
  const file = awayPlayerImage.files[0];

  if (pos === "GK" && homePlayers.some(p => p.pos === "GK")) {
    alert("Only 1 Goalkeeper allowed");
    return;
  }

  if (pos === "RB" && homePlayers.some(p => p.pos === "RB")) {
    alert("Only 1 RB allowed");
    return;
  }

  if (pos === "LB" && homePlayers.some(p => p.pos === "LB")) {
    alert("Only 1 LB allowed");
    return;
  }

  if (pos === "LMF" && homePlayers.some(p => p.pos === "LMF")) {
    alert("Only 1 LMF allowed");
    return;
  }

  if (pos === "RMF" && homePlayers.some(p => p.pos === "RMF")) {
    alert("Only 1 RMF allowed");
    return;
  }

  if (pos === "LWF" && homePlayers.some(p => p.pos === "LWF")) {
    alert("Only 1 LWF allowed");
    return;
  }

  if (pos === "RWF" && homePlayers.some(p => p.pos === "RWF")) {
    alert("Only 1 RWF allowed");
    return;
  }

  if (name && age && jersey && pos && file) {
    const reader = new FileReader();
    reader.onload = e => {
      awayPlayers.push({ name, age, jersey, pos, img: e.target.result, team: awayTeamName.value });
      document.getElementById('displayPlayer').style.display = "flex";
      awayPlayersDiv.style.display = "block";
      showAwayPlayers();
      awayPlayersName.values = ''; 
      awayPlayersAge.values = '';
      awayJerseyNumber.values = '';
      awayPlayerPosition.values = '';
      awayPlayerImage.values = '';
      // Save player to localStorage
      let players = JSON.parse(localStorage.getItem('players') || '[]');
      players.push({ img: e.target.result, name, age, jersey, pos, team: awayTeamName.value });
      localStorage.setItem('players', JSON.stringify(players));
    }
    reader.readAsDataURL(file);
  }else{
        alert("Please fill all fields for Away Player");
    };
}

// Display home players
const showHomePlayers = () => {
  homePlayersDiv.innerHTML = '';
  let cbCount = 0;
  let cmfCount = 0;
  if (homePlayers.length > 0) {
    document.getElementById('displayPlayer').style.display = 'flex';
    homePlayersDiv.style.display = 'block';
    awayPlayersDiv.style.display = 'none';
  } else {
    homePlayersDiv.style.display = 'none';
    if (awayPlayers.length === 0) document.getElementById('displayPlayer').style.display = 'none';
  }
  homePlayers.forEach(p => {
    let pos = positionMap[p.pos];
    if (Array.isArray(pos)) {
      if (p.pos === "CB") {
        pos = pos[cbCount % pos.length];
          cbCount++;
      } else if (p.pos === "CMF") {
        pos = pos[cmfCount % pos.length];
        cmfCount++;
      }
    }
    if (pos) {
      const div = document.createElement('div');
      div.style = `position:absolute; top:${pos.top}%; left:${pos.left}%;
                   transform:translate(-50%,-50%); max-height:100px;
                   width:auto; background:#fff;padding:8px;
                   border-radius:10px; text-align:center;`;
      div.innerHTML = `<img src="${p.img}" style="width:35px;height:35px;border-radius:50%;"><br>
                       <p style="margin-top: -5px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">${p.name}</p><p style="margin-top: -20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">NO: #${p.jersey}</p><p style="margin-top: -20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-style: italic;">${p.pos}</p>`;
      homePlayersDiv.appendChild(div);
    }
  });
}

// Display away players
const showAwayPlayers = () => {
  awayPlayersDiv.innerHTML = '';
  let cbCount = 0;
  let cmfCount = 0;
  if (awayPlayers.length > 0) {
    document.getElementById('displayPlayer').style.display = 'flex';
    awayPlayersDiv.style.display = 'block';
  } else {
    awayPlayersDiv.style.display = 'none';
    if (homePlayers.length === 0) document.getElementById('displayPlayer').style.display = 'none';
  }
  awayPlayers.forEach(p => {
    let pos = positionMap[p.pos];
    if (Array.isArray(pos)) {
      if (p.pos === "CB") {
        pos = pos[cbCount % pos.length];
        cbCount++;
      } else if (p.pos === "CMF") {
        pos = pos[cmfCount % pos.length];
        cmfCount++;
      }
    }
    if (pos) {
      const div = document.createElement('div');
      div.style = `position:absolute;top:${100 - pos.top}%;left:${100 - pos.left}%;
                   transform:translate(-50%,-50%);
                   width:auto; max-height:100px; background:#fff;padding:8px;
                   border-radius:10px;text-align:center;`;
      div.innerHTML = `<img src="${p.img}" style="width:35px;height:35px;border-radius:50%;"><br>
                      <p style="margin-top: -5px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">${p.name}</p><p style="margin-top: -20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">NO: #${p.jersey}</p><p style="margin-top: -20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-style: italic;">${p.pos}</p>`;
      awayPlayersDiv.appendChild(div);
    }
  });
}

// Navbar Show/Hide 
const sideNavbar = document.getElementById('sideNavbar');
const navbarToggle = document.getElementById('navbarToggle');
  cancel.innerHTML =  '✖';
navbarToggle.addEventListener('click', function() {
  sideNavbar.classList.toggle('hide');
  cancel.innerHTML = sideNavbar.classList.contains('hide') ? '☰' : '✖';
  
});

// Hide navbar by default on small screens
if (window.innerWidth < 900) {
  sideNavbar.classList.add('hide');
}

// Theme Toggle
const themeButtons = document.querySelectorAll('.theme-btn');
themeButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    const theme = btn.getAttribute('data-theme');
    setTheme(theme);
  });
});

const setTheme = (theme) => {
  document.body.classList.remove('theme-black', 'theme-blue', 'theme-red', 'theme-green', 'theme-white');
  document.body.classList.add('theme-' + theme);
  const navbarToggle = document.getElementById('navbarToggle');
  const cancel = document.getElementById('cancel');
  if (theme === 'black') {
    navbarToggle.style.background = '#fff';
    navbarToggle.style.color = '#fff';
    cancel.style.color = '#222';
  } else if (theme === 'blue') {
    navbarToggle.style.background = '#fff';
    navbarToggle.style.color = '#fff';
    cancel.style.color = '#3b82f6';
  } else if (theme === 'red') {
    navbarToggle.style.background = '#fff';
    navbarToggle.style.color = '#fff';
    cancel.style.color = 'red';
  } else if (theme === 'green') {
    navbarToggle.style.background = '#fff';
    navbarToggle.style.color = '#fff';
    cancel.style.color = '#22c55e';
  } else if (theme === 'white') {
    navbarToggle.style.background = '#fff';
    navbarToggle.style.color = '#222';
    cancel.style.color = '#222';
  }
}

// History Page Table Population 
if (document.getElementById('coachTable') && document.getElementById('playerTable')) {
  const themeButtons = document.querySelectorAll('.theme-btn');
  themeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const theme = btn.getAttribute('data-theme');
      setTheme(theme);
    });
  });
  // Navbar show/hide
  const sideNavbar = document.getElementById('sideNavbar');
  const navbarToggle = document.getElementById('navbarToggle');
  const cancel = document.getElementById('cancel');
  cancel.innerHTML = '✖';
  navbarToggle.addEventListener('click', function() {
    sideNavbar.classList.toggle('hide');
    cancel.innerHTML = sideNavbar.classList.contains('hide') ? '☰' : '✖';
  });
  // Update coach counter in navbar (history page)
  const coachCounter = document.getElementById('coachCounter');
  if (coachCounter) {
    let coaches = JSON.parse(localStorage.getItem('coaches') || '[]');
    coachCounter.textContent = 'Coaches Added: ' + coaches.length;
  }
  if (window.innerWidth < 900) {
    sideNavbar.classList.add('hide');
  }
  // Fill coach table
  const coachTable = document.getElementById('coachTable').getElementsByTagName('tbody')[0];
  let coaches = JSON.parse(localStorage.getItem('coaches') || '[]');
  coachTable.innerHTML = '';
  coaches.forEach(c => {
    let row = document.createElement('tr');
    row.innerHTML = `<td><img src="${c.img}" alt="Coach"></td><td>${c.name}</td><td>${c.age}</td><td>${c.team}</td><td>${c.formation}</td>`;
    coachTable.appendChild(row);
  });
  // Fill player table
  const playerTable = document.getElementById('playerTable').getElementsByTagName('tbody')[0];
  let players = JSON.parse(localStorage.getItem('players') || '[]');
  playerTable.innerHTML = '';
  players.forEach(p => {
    let row = document.createElement('tr');
    row.innerHTML = `<td><img src="${p.img}" alt="Player"></td><td>${p.name}</td><td>${p.age}</td><td>${p.jersey}</td><td>${p.pos}</td><td>${p.team}</td>`;
    playerTable.appendChild(row);
  });
}