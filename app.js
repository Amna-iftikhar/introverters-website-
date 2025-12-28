const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const newsletterSchema = new mongoose.Schema({ email: String });
const Newsletter = mongoose.model('Newsletter', newsletterSchema);
// 1. Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/introvertersDB')
.then(() => console.log("MongoDB Connected!"))
.catch(err => console.log(err));

// 2. Settings
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// 3. Database Schema (Structure)
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});
const Contact = mongoose.model('Contact', contactSchema);

// 4. ROUTES (Saray Pages ka rasta)

// Home Page
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views/index.html')));

// Shop Page
app.get('/shop', (req, res) => res.sendFile(path.join(__dirname, 'views/shop.html')));

// About Page
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'views/about.html')));

// Contact Page
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'views/contact.html')));

// Cart Page
app.get('/cart', (req, res) => res.sendFile(path.join(__dirname, 'views/cart.html')));

// Contact Form ka data Save karna
app.post('/contact', async (req, res) => {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.send("<h1>Message Sent!</h1><a href='/'>Back Home</a>");
});

app.post('/newsletter', async (req, res) => {
    const newSub = new Newsletter(req.body);
    await newSub.save();
    res.send("<h1>Shukriya! Aap subscribe ho gaye hain.</h1><a href='/'>Back Home</a>");
});

// ADMIN PANEL (Secret Page to see messages)
app.get('/admin', async (req, res) => {
    const allMessages = await Contact.find({});
    let rows = "";
    allMessages.forEach(msg => {
        rows += `<tr>
            <td style="border:1px solid #bb86fc; padding:10px;">${msg.name}</td>
            <td style="border:1px solid #bb86fc; padding:10px;">${msg.email}</td>
            <td style="border:1px solid #bb86fc; padding:10px;">${msg.message}</td>
        </tr>`;
    });

    res.send(`
        <body style="background:#0d1117; color:white; font-family:sans-serif; padding:50px;">
            <h1 style="color:#bb86fc;">Admin - Messages List</h1>
            <table style="width:100%; border-collapse:collapse; border:1px solid #bb86fc;">
                <tr style="background:#bb86fc; color:black;">
                    <th>Name</th><th>Email</th><th>Message</th>
                </tr>
                ${rows}
            </table>
            <br><a href="/" style="color:#bb86fc;">Go to Website</a>
        </body>
    `);
});

// 5. Server Start
app.listen(3000, () => console.log("Website ready: http://localhost:3000"));