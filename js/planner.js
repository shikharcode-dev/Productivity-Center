export function initPlanner() {
    let plannerData = JSON.parse(localStorage.getItem('pro-dash-planner')) || {};
    const gridBox = document.getElementById('time-grid');

    function renderGrid() {
        gridBox.innerHTML = '';
        const currentHour = new Date().getHours(); 

        for (let i = 6; i <= 23; i++) {
            const timeLabel = `${i}:00 - ${i + 1}:00`;
            const savedText = plannerData[i] || "";
            
            // Highlight only the block that matches the real-world current hour
            const highlightStyle = (i === currentHour) 
                ? 'border-color: var(--primary-color); box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);' 
                : '';

            gridBox.innerHTML += `
                <div class="time-slot" style="${highlightStyle}">
                    <span class="time-label">${timeLabel}</span>
                    <input type="text" class="time-input" data-hour="${i}" placeholder="Plan..." value="${savedText}">
                </div>
            `;
        }
    }

    // Auto-save listener using event delegation
    gridBox.addEventListener('input', (e) => {
        if (e.target.classList.contains('time-input')) {
            const hourKey = e.target.getAttribute('data-hour');
            plannerData[hourKey] = e.target.value;
            localStorage.setItem('pro-dash-planner', JSON.stringify(plannerData));
        }
    });

    renderGrid();
}