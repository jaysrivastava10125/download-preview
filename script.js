var lod=document.querySelector("#inner")
var per=document.querySelector("h3")
var btn=document.querySelector("button")
var h4=document.querySelector("h4")
var grow=0;
btn.addEventListener("click",function(){
    var m=Math.floor(Math.random()*51)
    var tt=50+m
    btn.style.pointerEvents="none"
    var termi=setInterval(function(){
    grow++;
    lod.style.width=grow+"%";
    per.innerHTML=grow+"%"
},tt)
setTimeout(function(){
    btn.innerHTML="DOWNLOADED"
    console.log("downloaded in",tt/10,"sec")
    clearInterval(termi)
    h4.innerHTML=`the song.mp3 is downloaded in `+tt/10+" sec"
},tt*100)
})

// improve css and add random time download display thorigh add element