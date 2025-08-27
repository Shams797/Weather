const apiKey="cc766bfec5de092154ff361c555962d4";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?q=";
const searchBox = document.querySelector(".search input")
const searchBut = document.querySelector(".search Button")
const icon=document.querySelector(".weather-icon")
const hide=document.querySelector(".weather");
const wrong=document.querySelector(".wrong");

async function checkWeather(city){
    const responce= await fetch(apiUrl + city +`&appid=${apiKey}`);
    var data=await responce.json();
    // console.log(data);
    if(data.cod == "404"){
        hide.classList.add("hide")
        wrong.classList.remove("hide");
        searchBox.value="";
    }

    else{
        wrong.classList.add("hide");
        const celsius=data.main.temp - 273.15;
        document.querySelector(".city").innerHTML=data.name
        document.querySelector(".temp").innerHTML= Math.trunc(celsius) + "°C"
        document.querySelector(".humidity").innerHTML=data.main.humidity +"%"
        document.querySelector(".wind").innerHTML=data.wind.speed +" km/h"
        searchBox.value="";
        
        if(data.weather[0].main == "Clouds"){
            icon.src="images/clouds.png";
        }
        else if(data.weather[0].main == "clear"){
            icon.src="images/clear.png";
        }

        else if(data.weather[0].main == "drizzle"){
            icon.src="images/drizzle.png";
        }

        else if(data.weather[0].main == "mist"){
            icon.src="images/mist.png";
        }
        
        else if(data.weather[0].main == "rain"){
            icon.src="images/rain.png";
        }

        else if(data.weather[0].main == "snow"){
            icon.src="images/snow.png";
        }

        hide.classList.remove("hide")

    }
    
}

searchBut.addEventListener("click",()=>{
    checkWeather(searchBox.value)
})


