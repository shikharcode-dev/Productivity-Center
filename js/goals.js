export function initGoals() {
    let goals = JSON.parse(localStorage.getItem('pro-dash-goals')) || [];

    const form = document.getElementById('goal-form');
    const nameInput = document.getElementById('goal-name');
    const targetInput = document.getElementById('goal-target');
    const goalList = document.getElementById('goal-list');

    function renderGoals() {
        goalList.innerHTML = '';

        if (goals.length === 0) {
            goalList.innerHTML = '<p style="text-align:center; color: var(--text-sub); margin-top: 20px;">No goals yet. Set a target!</p>';
            return;
        }

        goals.forEach(goal => {
            // Calculate the percentage for the progress bar
            let progressPercent = (goal.current / goal.target) * 100;
            if (progressPercent > 100) progressPercent = 100;

            const isComplete = goal.current >= goal.target;
            const barColor = isComplete ? '#10b981' : 'var(--primary-color)';

            const li = document.createElement('li');
            li.style.cssText = `
                background: var(--input-bg);
                padding: 20px;
                border-radius: 16px;
                margin-bottom: 15px;
                border: 1px solid var(--glass-border);
            `;

            li.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h4 style="font-size: 1.2rem;">${goal.title}</h4>
                    <span style="font-weight: bold; color: ${barColor};">${goal.current} / ${goal.target}</span>
                </div>
                
                <div style="width: 100%; height: 10px; background: rgba(255,255,255,0.1); border-radius: 10px; margin-bottom: 15px; overflow: hidden;">
                    <div style="width: ${progressPercent}%; height: 100%; background: ${barColor}; transition: width 0.4s ease;"></div>
                </div>

                <div style="display: flex; gap: 10px; justify-content: flex-end;">
                    <button class="btn plus-btn" data-id="${goal.id}" style="padding: 8px 15px; background: var(--glass-glow); color: white; border-radius: 8px;">+1</button>
                    <button class="btn minus-btn" data-id="${goal.id}" style="padding: 8px 15px; background: var(--glass-glow); color: white; border-radius: 8px;">-1</button>
                    <button class="btn red-btn delete-goal-btn" data-id="${goal.id}" style="padding: 8px 15px; border-radius: 8px;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            goalList.appendChild(li);
        });
    }

    function saveAndRender() {
        localStorage.setItem('pro-dash-goals', JSON.stringify(goals));
        renderGoals();
    }

    // --- ADD NEW GOAL ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newGoal = {
            id: Date.now(),
            title: nameInput.value,
            target: Number(targetInput.value),
            current: 0 // Always start at 0
        };

        goals.push(newGoal);
        saveAndRender();
        form.reset();
    });

    // --- INTERACT WITH GOALS (Plus, Minus, Delete) ---
    goalList.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        const goalId = Number(btn.getAttribute('data-id'));
        const goal = goals.find(g => g.id === goalId);

        if (btn.classList.contains('delete-goal-btn')) {
            goals = goals.filter(g => g.id !== goalId);
        } else if (btn.classList.contains('plus-btn') && goal) {
            goal.current++;
        } else if (btn.classList.contains('minus-btn') && goal) {
            if (goal.current > 0) goal.current--; // Don't let it go below 0
        }

        saveAndRender();
    });

    renderGoals();
}