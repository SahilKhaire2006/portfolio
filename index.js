const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const hbs = require('hbs');

const temppath = path.join(__dirname, '../bhanu/templates/views');
const partialpath = path.join(__dirname, '../bhanu/templates/partials');


app.set("view engine", 'hbs');
app.set('views', temppath);
hbs.registerPartials(partialpath);

app.get("/", (req, res) => {
    res.render('index');
})

app.get("/about", (req, res) => {
    res.render('about');
})

app.get("/contact", (req, res) => {
    res.render('contact');
})

app.get("/portfolio", (req, res) => {
    res.render('portfolio');
})

app.get("/resume", (req, res) => {
    res.render('resume');
})

app.listen(port,()=>
{
    console.log(`server is running on http://localhost:${port}`);
})