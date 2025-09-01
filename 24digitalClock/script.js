const time = document.querySelector('.time')



function currentTime() {

    console.log(time)
    const getTime = new Date();
    console.log(getTime)
    let mini = getTime.getMinutes();
    let hours = getTime.getHours();
    let sec = getTime.getSeconds();
    const miliSec = getTime.getMilliseconds();
    console.log(mini, hours, sec, miliSec)
    hours= hours<10? "0"+hours :hours;
    mini= mini<10? "0"+mini :mini;
    sec= sec<10? "0"+sec :sec;
    const timeString= hours+":"+mini+":"+sec;
    time.textContent= timeString;

}
setInterval(currentTime, 1000)
