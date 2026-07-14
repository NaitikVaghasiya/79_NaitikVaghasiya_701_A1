document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggleBtn');
    const status = document.getElementById('status');

    toggleBtn.addEventListener('click', function() {
        if (status.innerText === 'Online') {
            status.innerText = 'Offline';
            status.style.color = 'red';
        } else {
            status.innerText = 'Online';
            status.style.color = 'green';
        }
    });
});
