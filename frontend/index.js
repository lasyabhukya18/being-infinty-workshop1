var users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

var curId = 0;

var userName = document.getElementById("user-Name");
var userGender = document.getElementById("user-Gender");
var userImage = document.getElementById("userImage");


function toggleUser() {
    curId = 1 - curId;
    userName.innerText = users[curId].name;
    userGender.innerText = users[curId].gender;
    userImage.src = users[curId].image;
}
function randomUser() {
    fetch("https://randomuser.me/api/")
     .then(function(res){
        return res.json();
     })
     .then(function(data){
      
      var userName = document.getElementById("user-Name");
      var userGender = document.getElementById("user-Gender");
      var userImage = document.getElementById("userImage");
      userImage.src = data.results[0].picture.large;
      userGender.innerHTML = data.results[0].gender;
      userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
     })
     .catch(function(error){
        console.log(error);
     });
    }