let outterlayout=document.querySelector(".outter-layout");
let form=document.getElementById("form");
let city=document.getElementById("city");
let buttoncheck=document.querySelector("button");
let output=document.querySelector(".output");
let para=document.getElementById("para");
let apiKey="a7a7e07fad25532072ff8716e5ef8c6b";

buttoncheck.addEventListener("click",async(event) =>
{
    event.preventDefault();

    let cityName=city.value;
    if (cityName === "" )
    {
        para.innerText="please enter a valid city name";
        output.style.display="none";
        return;

    }
    try{
        let response=await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`);

        let data=await response.json();


        if(data.cod == "404"){

            para.innerText = "City not found";

            output.style.display = "none";

            return;
        }
        para.innerText = "Weather details loaded";

        output.style.display = "block";

        output.innerHTML = `

            <h2>${data.name}</h2>

            <p>🌡️ Temperature : ${data.main.temp}°C</p>

            <p>💧 Humidity : ${data.main.humidity}%</p>

            <p>☁️ Condition : ${data.weather[0].main}</p>

        `;

    }
     catch(error){

        para.innerText = "Something went wrong";

        output.style.display = "none";

    }

});
