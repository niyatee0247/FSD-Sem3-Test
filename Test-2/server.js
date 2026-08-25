const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end(`
            <h1>Student Record Form</h1>

            <form method="POST" action="/add">
                Student Name:
                <input type="text" name="name"><br><br>

                Roll Number:
                <input type="text" name="roll"><br><br>

                Course:
                <input type="text" name="course"><br><br>

                Email:
                <input type="email" name="email"><br><br>

                <button type="submit">Add Student</button>
            </form>

            <br>
            <a href="/students">View Students</a>
        `);
    }

    else if (req.url === '/add' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const data = new URLSearchParams(body);

            const student = {
                name: data.get('name'),
                roll: data.get('roll'),
                course: data.get('course'),
                email: data.get('email')
            };

            fs.readFile('students.json', 'utf8', (err, file) => {

                let students = [];

                if (!err) {
                    students = JSON.parse(file);
                }

                students.push(student);

                fs.writeFile(
                    'students.json',
                    JSON.stringify(students, null, 2),
                    () => {
                        res.end(`
                            <h1>Student Added Successfully</h1>
                            <a href="/">Add Another</a><br>
                            <a href="/students">View Students</a>
                        `);
                    }
                );
            });
        });
    }

    else if (req.url === '/students') {

        fs.readFile('students.json', 'utf8', (err, data) => {

            const students = err ? [] : JSON.parse(data);

            res.writeHead(200, { 'Content-Type': 'text/html' });

            let html = '<h1>Student Records</h1>';

            students.forEach(s => {
                html += `
                    <p>
                        Name: ${s.name}<br>
                        Roll: ${s.roll}<br>
                        Course: ${s.course}<br>
                        Email: ${s.email}
                    </p>
                    <hr>
                `;
            });

            html += '<a href="/">Back to Form</a>';

            res.end(html);
        });
    }

    else {
        res.writeHead(404);
        res.end('<h1>404 - Page Not Found</h1>');
    }
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});