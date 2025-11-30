const btn = document.getElementById('getDataBtn');
const tableBody = document.querySelector('#commentsTable tbody');
btn.addEventListener('click', function() {
        fetch('https://jsonplaceholder.typicode.com/comments')
        .then(response => response.json()) 
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach(comment => {
                const row = `
                    <tr>
                        <td>${comment.id}</td>
                        <td>${comment.name}</td>
                        <td>${comment.email}</td>
                        <td>${comment.body}</td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
            btn.textContent = "Fetch Data";
        })
        .catch(error => {
            console.error('Error occurred:', error);
            btn.textContent = "Error!";
        });
});