const apikey="28035b107c7e52395c7a7b93e5e17f85"
const apiurl="https://api.openweathermap.org/data/2.5/weather?q="

const input=document.getElementById("cityInput");
const button=document.getElementById("searchBtn");
const weatherBox=document.querySelector(".weather");
const errorBox=document.querySelector(".error");

const temp = document.querySelector(".temp");
const City = document.querySelector(".city");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const weatherIcon = document.querySelector(".weather-icon");
async function checkWeather(city){
    const response= await fetch(apiurl+city+`&appid=${apikey}&units=metric`);
    if(response.status===404){
        errorBox.style.display="block";
        weatherBox.style.display="none";
        return;
    }
    const data=await response.json();
    temp.innerHTML=Math.round(data.main.temp)+"°C";
    City.innerText=data.name;
    humidity.innerHTML=data.main.humidity+"%";
    wind.innerHTML=data.wind.speed+"km/h";
    errorBox.style.display="none";
    weatherBox.style.display="block";

    const weatherIcons ={
        Clear:"images/clear.png",
        Rain:"images/rain.png",
        Drizzle:"images/drizzle.png",
        Clouds:"images/clouds.png",
        Mist:"images/Mist.png",
        Snow:"images/snow.png"
    }
    let weatherMain =data.weather[0].main;
    console.log(weatherMain)
    let icon=weatherIcons[weatherMain]||"images/default.png";
    weatherIcon.src=icon;
}

button.addEventListener("click",()=>{
    checkWeather(input.value);
    input.value="";
})

