const user = [
    {
        "name": "Jane Doe",
        "gender": "Female",
        "img": "jane.png"
    },
    {
        "name": "John Doe",
        "gender": "Male",
        "img": "John.png"
    }
];

var curId = 0;

function ToggleEvent() {
    if (curId == 0) curId = 1;
    else curId = 0;

    const userImage = document.getElementById("user_images");
    userImage.src = user[curId].img;

    const username = document.getElementById("user_name");
    username.innerHTML = user[curId].name;

    const usergender = document.getElementById("user_gender");
    usergender.innerText = user[curId].gender;
}

function RandomEvent() {
    fetch("https://randomuser.me/api")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {
            const randomUser = data.results[0]; 
            const userImage = document.getElementById("user_images");
            userImage.src = randomUser.picture.medium;

            const username = document.getElementById("user_name");
            username.innerHTML = `${randomUser.name.first} ${randomUser.name.last}`;

            const usergender = document.getElementById("user_gender");
            usergender.innerText = randomUser.gender.charAt(0).toUpperCase() + randomUser.gender.slice(1);
        })
        .catch(function (error) {
            console.error("Error fetching random user:", error);
        });
}