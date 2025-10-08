const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>My Node.js App</title>
        <style>
          body { 
            font-family: Arial; 
            background: #f4f6fa; 
            padding: 40px; 
            color: #222;
          }
          .container {
            max-width: 650px;
            background: #fff;
            padding: 30px 40px;
            margin: 40px auto;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0,0,0,0.07);
          }
          h1 { color: #0a41ab;}
          p { font-size: 1.1em; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Welcome to My Node.js Assignment for WEXA_AI  🚀</h1>
          <p>This project demonstrates containerization, CI/CD, and Kubernetes deployment using Docker and GitHub Actions.</p>
          <hr>
          <ul>
            <li>Dockerized and deployed to the cloud</li>
            <li>Automated builds and publishing ⏩</li>
            <li>Modern CI/CD workflow</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
