const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const servicesRouter = require('./routes/services.router');
const bookingsRouter = require('./routes/bookings.router');
const viewsRouter = require('./routes/views.router');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/views', viewsRouter);

module.exports = app;
