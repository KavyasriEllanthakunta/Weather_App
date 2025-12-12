

function getData()
{
    let input=document.getElementById("input")
    showWeather(input.value)
    // console.log(input.value);
    
}

async function showWeather(city)
{
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '1c0fbe13cbmsh0f3386c55483c12p1f0c4ejsnb8c6eb838790',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok)
    {
        throw new Error("Something went wrong")
    }
	const result = await response.json();
	// console.log(result);
    getWeather(result);
} catch (error) {
	console.error(error);
}
}
function getWeather(data)
{
    let div1 =document.getElementById("main")
    div1.innerHTML=`<b>Temperature : ${data.main.temp}°C </b>`;
}


