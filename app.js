const express = require('express');
const app = express();
const port = 3000;
let userid = null;

app.get('/', (req, res) => {
    console.log('Root running...')
    res.send('root')
})

app.get('/about', (req, res) => {
    console.log('About running...')
    res.send('about')
})

app.post('/data', (req, res) => {
    console.log('Data running...')
    res.send('data')
})

app.get('/users', (req, res) => {
    console.log('Users running...')
    res.redirect('/users/signup')
})

app.get('/users/signup', (req, res) => {
    console.log('Users signup running...')
    res.send('signup')
})

app.get('/users/signin', (req, res) => {
    console.log('Users signin running...')
    res.send(`Bem-vindo ${userid}`)
})

app.get('/users/:id', (req, res) => {
    console.log('Users Id running...')
    userid = req.params.id;
    res.send('Users Id');
})

app.use((req, res) => {
    res.status(404).send('Page Not Found...')
})

app.listen(port, () => {
    console.log('System running on port ' + port)
});
