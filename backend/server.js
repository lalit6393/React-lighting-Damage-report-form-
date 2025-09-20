const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());


app.get('/', (req, res) => {
    res.send('Hello from express');
})

app.post('/token', (req, res) => {
    res.status(200).json({ token: "abcd" });
})

app.listen(4000, () => {
    console.log(`Server start at http://localhost:4000`);
})