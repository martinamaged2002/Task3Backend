
const form = document.getElementById('form1');
const input = document.getElementById('address');
const result = document.getElementById('result');
form.addEventListener('submit', function(e){
    e.preventDefault(); 
    const location = input.value;
    result.innerHTML = "Loading...";
    fetch('http://localhost:3000/weather?address='+location)
    .then(response => response.json())
    .then(data => {

        if(data.error){
            result.innerHTML = `<p style="color:red">${data.error}</p>`;
        } else {
            result.innerHTML = `
                <p><b>Country:</b>  ${data.location}</p>
                <p><b>Latitude:</b> ${data.latitude}</p>
                <p><b>Longitude:</b> ${data.longitude}</p>
                <p><b>Temperature:</b> ${data.forecast.temp} °C</p>
            `;
        }
    })
});

