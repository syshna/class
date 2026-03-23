function change(cursor) {
var links = document.getElementsByClassName("links");
for (var i=0; i<links.length; i++ ) {
    links[i].classList.remove("active");
}
links[cursor].classList.add("active");
}




var days = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця"];
var day=0; 


function changeday () {
        document.getElementsByClassName("day")[0].textContent=days[day];
}




function nextday() {
    day++;
    if (day>4) {
        day=0;
    }
    changeday ();

}


function prevday() {
    day--;
    if (day<0) {
        day=4;
    }
    changeday ();

}

function info (source) {
    window.location.href="student.html";
}

let audio = document.getElementById("audio");
const playBtn = document.getElementById('plaz');
function playPause() {
    if (audio.paused) {
      audio.play();
      // Меняем иконку на паузу
      playBtn.classList.remove('fa-circle-play');
      playBtn.classList.add('fa-circle-pause');
    } else {
      audio.pause();
      // Меняем иконку обратно на play
      playBtn.classList.remove('fa-circle-pause');
      playBtn.classList.add('fa-circle-play');
    }
  }
  

