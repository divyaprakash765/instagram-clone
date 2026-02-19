const express = require('express');
const { UserController } = require('../../controllers');
const { authenticate } = require('../../middlewares');

const app = express();

app.post('/signup', UserController.signup);
app.post('/login', UserController.login);
app.get('/logout', authenticate, UserController.logout); 
app.get('/logout-all-devices', authenticate, UserController.logoutToAllDevices);
app.get('/get-all-details',UserController.getAllUsers);
app.get('/get-user/:id',UserController.getUserById);

module.exports = app;