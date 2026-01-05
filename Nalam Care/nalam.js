
const ctx = document.getElementById('barChart').getContext('2d');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['1900', '1950', '1989', '2000'],
        datasets: [{
            label: 'Patient In',
            data: [100, 400, 800, 2000],
            backgroundColor: 'rgba(54, 162, 235, 0.7)'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false }
        }
    }
});


const calendarEl = document.getElementById('calendar');
let currentDate = new Date();

function renderCalendar(date) {
    calendarEl.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'calendar-header';

    const prevBtn = document.createElement('button');
    prevBtn.textContent = '◀';
    prevBtn.onclick = () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    };

    const nextBtn = document.createElement('button');
    nextBtn.textContent = '▶';
    nextBtn.onclick = () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    };

    const title = document.createElement('h3');
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    title.textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

    header.appendChild(prevBtn);
    header.appendChild(title);
    header.appendChild(nextBtn);

    calendarEl.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'calendar-grid';

    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    days.forEach(day => {
        const cell = document.createElement('div');
        cell.textContent = day;
        cell.style.fontWeight = 'bold';
        grid.appendChild(cell);
    });

    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const lastDate = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement('div'));
    }

    for (let d = 1; d <= lastDate; d++) {
        const dayCell = document.createElement('div');
        dayCell.textContent = d;
        dayCell.className = 'day';

        if (isToday(date, d)) {
            dayCell.classList.add('today');
        }

        grid.appendChild(dayCell);
    }

    calendarEl.appendChild(grid);

    const note = document.createElement('div');
    note.className = 'note';
    note.textContent = 'No Appointment';
    calendarEl.appendChild(note);
}

function isToday(date, day) {
    const today = new Date();
    return today.getDate() === day &&
           today.getMonth() === date.getMonth() &&
           today.getFullYear() === date.getFullYear();
}

renderCalendar(currentDate);

function cardClick(role) {
    window.location.href = `${role}.html`;
}
