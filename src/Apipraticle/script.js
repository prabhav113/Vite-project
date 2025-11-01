document.getElementById("joke-btn").addEventListener('click', getJokeFromAPI)

function getJokeFromAPI() {
    fetch('https://official-joke-api.appspot.com/random_joke')
        .then(res => res.json())
        .then(data => {
            console.log(data);
            document.getElementById('joke').textContent = `${data.setup} | ${data.punchline}`;
        })
        .catch(err => console.log('Error while fetching joke', err));
}


