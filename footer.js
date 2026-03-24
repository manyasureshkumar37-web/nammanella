<script>
        // Generate dates for last 7 days
        function generateLast7Days() {
            const editionDates = document.getElementById('editionDates');
            const today = new Date();
            const dates = [];
            
            for (let i = 0; i < 7; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                
                const day = date.getDate();
                const month = date.toLocaleDateString('en-US', { month: 'short' });
                const year = date.getFullYear();
                
                dates.push({
                    day: day,
                    month: month,
                    year: year,
                    fullDate: `${month} ${day} ${year}`
                });
            }
            
            // Clear existing content
            editionDates.innerHTML = '';
            
            // Add dates to list
            dates.forEach(dateObj => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <i class="fas fa-calendar"></i>
                    <span>${dateObj.fullDate}</span>
                `;
                editionDates.appendChild(li);
            });
        }

        // Initialize dates when page loads
        document.addEventListener('DOMContentLoaded', generateLast7Days);
        
        // Update dates every day at midnight
        function checkForNewDay() {
            const now = new Date();
            const lastUpdate = localStorage.getItem('lastDateUpdate');
            const today = now.toDateString();
            
            if (lastUpdate !== today) {
                generateLast7Days();
                localStorage.setItem('lastDateUpdate', today);
            }
        }
        
        // Check for new day every minute
        setInterval(checkForNewDay, 60000);
        
        // Initial check
        checkForNewDay();
    </script>