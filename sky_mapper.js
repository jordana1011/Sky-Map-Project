"use strict";
/* Sky Map
    Author: Jordan Stowers
    Date: 6/5/26

    This displays the current time and date and
    determines which sky map image to show.
*/


//Current date and time
var thisTime = new Date();
var timeStr = thisTime.toLocaleString();
document.getElementById("timestamp").innerHTML = timeStr;

//Sky map used for current day and time
var thisHour = thisTime.getHours();
var thisMonth = thisTime.getMonth();
var mapNum = (thisMonth*2+thisHour) % 24;
var imgStr = "<img src='sd_sky" + mapNum + ".png'/>";


//Code for inline image of the sky map
document.getElementById("planet").insertAdjacentHTML('afterbegin', imgStr);