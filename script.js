const initialBuses = [
  { number: 1, source: 'ISBT', destination: 'Rishikesh', totalSeats: 43, availableSeats: 43, fare: 80.0 },
  { number: 2, source: 'Clement Town', destination: 'Haridwar', totalSeats: 35, availableSeats: 35, fare: 120.0 },
  { number: 3, source: 'Dehradun', destination: 'Mussoorie', totalSeats: 30, availableSeats: 30, fare: 70.0 },
  { number: 4, source: 'ISBT', destination: 'Paonta', totalSeats: 50, availableSeats: 50, fare: 150.0 },
  { number: 5, source: 'Dehradun', destination: 'Vikasnagar', totalSeats: 25, availableSeats: 25, fare: 60.0 },
  { number: 6, source: 'Shubhash Nagar', destination: 'ClockTower', totalSeats: 20, availableSeats: 20, fare: 50.0 },
  { number: 7, source: 'Dehradun', destination: 'Saharanpur', totalSeats: 38, availableSeats: 38, fare: 130.0 },
  { number: 8, source: 'ISBT', destination: 'Doiwala', totalSeats: 32, availableSeats: 32, fare: 55.0 }
];

const initialTrains = [
  { number: 101, source: 'Dehradun', destination: 'Rishikesh', totalSeats: 200, availableSeats: 200, fare: 90.0 },
  { number: 102, source: 'Dehradun', destination: 'Haridwar', totalSeats: 180, availableSeats: 180, fare: 100.0 },
  { number: 103, source: 'Dehradun', destination: 'Cantt', totalSeats: 150, availableSeats: 150, fare: 70.0 },
  { number: 104, source: 'Dehradun', destination: 'Saharanpur', totalSeats: 120, availableSeats: 120, fare: 120.0 },
  { number: 105, source: 'Dehradun', destination: 'ClockTower', totalSeats: 100, availableSeats: 100, fare: 60.0 },
  { number: 106, source: 'Dehradun', destination: 'Bhauwala', totalSeats: 180, availableSeats: 180, fare: 140.0 },
  { number: 107, source: 'Dehradun', destination: 'MussoorieRd', totalSeats: 80, availableSeats: 80, fare: 50.0 },
  { number: 108, source: 'Dehradun', destination: 'Doiwala', totalSeats: 150, availableSeats: 150, fare: 75.0 }
];

const BUSES_KEY = 'pbl_buses_v1';
const TRAINS_KEY = 'pbl_trains_v1';
const CURRENT_USER = 'pbl_current_user';

const loginBox = document.getElementById('loginBox');
const mainScreen = document.getElementById('mainScreen');
const busScreen = document.getElementById('busScreen');
const trainScreen = document.getElementById('trainScreen');

function initStorage() {
  if (!localStorage.getItem(BUSES_KEY)) {
    localStorage.setItem(BUSES_KEY, JSON.stringify(initialBuses));
  }
  if (!localStorage.getItem(TRAINS_KEY)) {
    localStorage.setItem(TRAINS_KEY, JSON.stringify(initialTrains));
  }
}

function getBuses() {
  return JSON.parse(localStorage.getItem(BUSES_KEY) || '[]');
}
function getTrains() {
  return JSON.parse(localStorage.getItem(TRAINS_KEY) || '[]');
}
function saveBuses(b) { localStorage.setItem(BUSES_KEY, JSON.stringify(b)); }
function saveTrains(t) { localStorage.setItem(TRAINS_KEY, JSON.stringify(t)); }

function login() {
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  if (!user || !pass) {
    alert('Please enter username and password');
    return;
  }
  sessionStorage.setItem(CURRENT_USER, user);
  loginBox.style.display = 'none';
  mainScreen.style.display = '';
  renderAll();
  alert('Welcome, ' + user);
}

function logout() {
  sessionStorage.removeItem(CURRENT_USER);
  loginBox.style.display = '';
  mainScreen.style.display = 'none';
}

function showBus() {
  busScreen.style.display = '';
  trainScreen.style.display = 'none';
  renderBuses();
}
function showTrain() {
  busScreen.style.display = 'none';
  trainScreen.style.display = '';
  renderTrains();
}

function renderAll() {
  showBus();
}

function renderBuses() {
  const buses = getBuses();
  let html = '<h2>Buses</h2>';
  html += '<table><tr><th>No</th><th>From</th><th>To</th><th>Fare</th><th>Total</th><th>Available</th><th>Action</th></tr>';
  buses.forEach(b => {
    html += `<tr>
      <td>${b.number}</td>
      <td>${b.source}</td>
      <td>${b.destination}</td>
      <td>${b.fare.toFixed(2)}</td>
      <td>${b.totalSeats}</td>
      <td>${b.availableSeats}</td>
      <td>
        <button onclick="openBookDialog('bus', ${b.number})">Book</button>
        <button onclick="openCancelDialog('bus', ${b.number})">Cancel</button>
      </td>
    </tr>`;
  });
  html += '</table>';
  busScreen.innerHTML = html;
}

function renderTrains() {
  const trains = getTrains();
  let html = '<h2>Trains</h2>';
  html += '<table><tr><th>No</th><th>From</th><th>To</th><th>Fare</th><th>Total</th><th>Available</th><th>Action</th></tr>';
  trains.forEach(t => {
    html += `<tr>
      <td>${t.number}</td>
      <td>${t.source}</td>
      <td>${t.destination}</td>
      <td>${t.fare.toFixed(2)}</td>
      <td>${t.totalSeats}</td>
      <td>${t.availableSeats}</td>
      <td>
        <button onclick="openBookDialog('train', ${t.number})">Book</button>
        <button onclick="openCancelDialog('train', ${t.number})">Cancel</button>
      </td>
    </tr>`;
  });
  html += '</table>';
  trainScreen.innerHTML = html;
}

function openBookDialog(type, number) {
  const seats = parseInt(prompt('Enter seats to book:'), 10);
  if (!seats || seats <= 0) { alert('Invalid seats'); return; }
  if (type === 'bus') bookTicket(number, seats, 'bus');
  else bookTicket(number, seats, 'train');
}

function openCancelDialog(type, number) {
  const seats = parseInt(prompt('Enter seats to cancel:'), 10);
  if (!seats || seats <= 0) { alert('Invalid seats'); return; }
  if (type === 'bus') cancelTicket(number, seats, 'bus');
  else cancelTicket(number, seats, 'train');
}

function bookTicket(number, seats, type) {
  if (type === 'bus') {
    const buses = getBuses();
    const idx = buses.findIndex(b => b.number === number);
    if (idx === -1) { alert('Invalid bus number'); return; }
    if (seats > buses[idx].availableSeats) { alert('Only ' + buses[idx].availableSeats + ' seats available'); return; }
    buses[idx].availableSeats -= seats;
    saveBuses(buses);
    alert('Bus booked successfully');
    renderBuses();
  } else {
    const trains = getTrains();
    const idx = trains.findIndex(t => t.number === number);
    if (idx === -1) { alert('Invalid train number'); return; }
    if (seats > trains[idx].availableSeats) { alert('Only ' + trains[idx].availableSeats + ' seats available'); return; }
    trains[idx].availableSeats -= seats;
    saveTrains(trains);
    alert('Train booked successfully');
    renderTrains();
  }
}

function cancelTicket(number, seats, type) {
  if (type === 'bus') {
    const buses = getBuses();
    const idx = buses.findIndex(b => b.number === number);
    if (idx === -1) { alert('Invalid bus number'); return; }
    const booked = buses[idx].totalSeats - buses[idx].availableSeats;
    if (seats > booked) { alert('Cannot cancel more than booked (' + booked + ')'); return; }
    buses[idx].availableSeats += seats;
    saveBuses(buses);
    alert('Bus cancelled successfully');
    renderBuses();
  } else {
    const trains = getTrains();
    const idx = trains.findIndex(t => t.number === number);
    if (idx === -1) { alert('Invalid train number'); return; }
    const booked = trains[idx].totalSeats - trains[idx].availableSeats;
    if (seats > booked) { alert('Cannot cancel more than booked (' + booked + ')'); return; }
    trains[idx].availableSeats += seats;
    saveTrains(trains);
    alert('Train cancelled successfully');
    renderTrains();
  }
}

initStorage();

if (sessionStorage.getItem(CURRENT_USER)) {
  loginBox.style.display = 'none';
  mainScreen.style.display = '';
  renderAll();
} else {
  loginBox.style.display = '';
  mainScreen.style.display = 'none';
}
