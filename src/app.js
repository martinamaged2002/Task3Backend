const express = require('express');
const path = require("path");
const app = express();
const port = process.env.PORT || 3000;
const publicDirectory = path.join(__dirname, '../public');
app.use(express.static(publicDirectory));
app.set('view engine', 'hbs');
const viewsDirectory = path.join(__dirname, '../Temp1/views');
app.set('views', viewsDirectory);

const geocode = require('./Tools/geocode');
const forecast = require('./Tools/forecastFile');
app.get('/weather', (req, res) => {
    const address = req.query.address;

    if(!address){
        return res.render('index', { error: 'You must provide an address' });
    }

    geocode(address, (error, data) => {
        if(error){
            return res.send({ error });
        }

        forecast(data.latitude, data.longitude, (error, forecastData) => {
            if(error){
                return res.send( { error });
            }

            res.send({
                location: address,
                latitude: data.latitude,
                longitude: data.longitude,
                forecast: forecastData
            });
        });
    });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});