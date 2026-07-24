async function getWeather(){

    const city=document.getElementById("city").value;

    const result=document.getElementById("result");

    try{

        const response=await fetch("/weather/"+city);

        const data=await response.json();

        if(data.main){

            result.innerHTML=`
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            `;

        }else{

            result.innerHTML="City not found.";

        }

    }catch(error){

        result.innerHTML="Error fetching weather data.";

    }

}
