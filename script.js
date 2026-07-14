// Html Element ko select karna 
const timedisplay = document.getElementById("time-display");
const datedisplay = document.getElementById("date-display");
//Function jo time or date ko update karay ga 
function updateClock(){
    const now = new Date (); // pc ka current time and date nikalta hay 
     // Time nikalna
 let hours= now.getHours();
 let minutes=now.getMinutes();
 let seconds=now.getSeconds();
 let AMPM= hours>=12 ? "PM" :" AM";
 // 12-hour format mein convert karne ke liye (agar 13 baje hain toh 1 baje dikhaye)
 hours = hours%12;
 //this is a ternary operator means Agar hours ki value true hai, to hours ko wahi rehne do. Agar false hai, to uski value 12 kar do.
 hours=hours? hours:12;
    // Agar number 10 se chota ho toh shuru mein 0 lagane ke liye (jaise 05 instead of 5)
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes <10 ? "0" + minutes: minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    //Isme hum poora formatted time store karenge.
    const timestring =  ` ${hours}:${minutes}:${seconds} ${AMPM} `;
    timedisplay.textContent=timestring; //screen par dakhnay ka layay 
    //Date nikalnay ka layay 
    const options ={
        weekday:'long',
        year: 'numeric',
        month:'long',
        day: 'numeric'
    };
    const dateString= now.toLocaleDateString('en-US', options);
    datedisplay.textContent=dateString;
}
//"Har 1 second baad updateClock() function ko dobara chalao."
setInterval(updateClock,1000);
// Pehli baar page khulte hi clock chalane ke liye function ko call kiya
updateClock();
