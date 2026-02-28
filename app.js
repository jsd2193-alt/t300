document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('app-container');

    // Create tables from 2 to 9
    for (let i = 2; i <= 9; i++) {
        const card = document.createElement('div');
        card.className = 'table-card';
        
        const title = document.createElement('h2');
        title.textContent = `${i}단`;
        card.appendChild(title);

        const list = document.createElement('ul');
        list.className = 'multiplication-list';

        for (let j = 1; j <= 9; j++) {
            const item = document.createElement('li');
            item.className = 'multiplication-item';
            
            item.innerHTML = `
                <span class="factor">${i}</span> × 
                <span class="factor">${j}</span> = 
                <span class="result">${i * j}</span>
            `;
            
            list.appendChild(item);
        }

        card.appendChild(list);
        container.appendChild(card);

        // Add fun interaction
        card.addEventListener('click', () => {
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        });
    }
});
