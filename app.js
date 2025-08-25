//Get UI
const getaudioscreen = document.getElementById('audioscreen');
const playbtn = document.getElementById('play'),
      prevbtn = document.getElementById('prev'),
      nextbtn = document.getElementById('next'),
      stopbtn = document.getElementById('stop'); 
const getprogress = document.getElementById('progress'),
      getprogressbar = document.getElementById('progress-bar'); 
const getvolprogress = document.getElementById('volumeprogress'); 
const getdisplaytime = document.getElementById('displaytime');

const audios = ['sample1','sample2','sample3','song1','song2','song3','song4','song5','song6','song7','song8','song9','song10',
                'song11','song12','song13','song14','song15','song16','song17','song18','song19','song20','song21','song22','song23',
                'song24','song25','song26','song27','song28','song29','song30','song31','song32','song33','song34','song35','song36','song37','song38','song39','song40',
                'song41','song42','song43','song44','song45'];

let curridx = 0;       
// console.log(audios[curridx]); //sample1 
// loadaudio(audios[curridx]);    //


function loadaudio(audio){
    getaudioscreen.src = `./source/${audio}.mp3`;
}

function playaudio(){
    playbtn.querySelector('i.fas').classList.remove('fa-play');
    playbtn.querySelector('i.fas').classList.add('fa-pause');
    
    getaudioscreen.play(); //default function
}

// playaudio();

function pauseaudio(){
    playbtn.querySelector('i.fas').classList.add('fa-play');
    playbtn.querySelector('i.fas').classList.remove('fa-pause');
    
    getaudioscreen.pause(); //default function
}

pauseaudio();

function playandpauseaudio(){
    //paused default keywork for audio/video

    if(getaudioscreen.paused){
        getaudioscreen.play(); 
    }else{
        getaudioscreen.pause(); 
    }
}

function nextaudio(){
    curridx++;

    // 0 1 2        3-1=2
    if(curridx > audios.length-1){
        curridx = 0; 
    }

    console.log(curridx); 

    loadaudio(audios[curridx]);     // change sound track
    playaudio();                 // play change sound track

}

function previousaudio(){
    curridx--;

//     // 0 1 2
    if(curridx < 0){
        curridx = audios.length-1; 
    } 

    console.log(curridx); 

    loadaudio(audios[curridx]); 
    playaudio(); 

}

function updateprogress(e){
    // console.log(e.target);      // <audio id="audioscreen" class="audioscreen" src="./source/song1.mp3">
    
    // console.log(e.target.duration); //song last time    // 232.454965
    // console.log(e.target.currentTime); //song current time   // 6.602131

    //writing method 1
    // const getduration = e.target.duration; 
    // const getcurrenttime = e.target.currentTime; 
    // console.log(getduration,getcurrenttime);        // 19.173877 7.316621

    //writing method 2 (ES6)
    // const {duration,currentTime} = e.target; 
    // console.log(duration,currentTime);          //  19.173877 6.104535

    //writing method 3
    const {duration} = e.target; 
    const {currentTime} = e.target; 
    // console.log(duration,currentTime);      // 19.173877 6.424444

    // to fill the progressbar with percentage
    if(currentTime === 0){
        getprogressbar.style.width = "0%";
    }else{
        const progresspercent = (currentTime/duration)*100; 
        // console.log(progresspercent); 

        getprogressbar.style.width = `${progresspercent}%`;
    }

    //for forward for song 
    // const mins = Math.floor(currentTime/60); 
    // const secs = Math.floor(currentTime%60); 

    //for backward for song
    const mins = Math.floor((duration-currentTime)/60);
    const secs = Math.floor((duration-currentTime)%60); 
    // console.log(typeof mins); //number

    const minutevalue = mins.toString().padStart(2,'0'); //if you use padStart() concat number must be string
    // console.log(minutevalue); 
    const secondvalue = secs.toString().padStart(2,'0'); //if you use padStart() concat number must be string

    getdisplaytime.innerText = `${minutevalue}:${secondvalue}`; 

}

function stopaudio(){
    getaudioscreen.currentTime = 0; 
    getprogressbar.style.width = `0%`;
    
    pauseaudio(); 
}

function volumecontrol(){
    // console.log(getvolprogress.value); 
    // console.log(getaudioscreen.volume);  //1

    // volume default key from audio/video 
    getaudioscreen.volume = getvolprogress.value/100; 

    //1 is default (100%)
    //0.5 half volume (50%)
    // 0 mute (0%)
}

function progressaudioclick(e){
    // console.log(e.target);      // <div id="progress" class="progress">
    // console.log(this);          // <div id="progress" class="progress">

    const width = this.clientWidth; 
    // console.log(width);                 // 68

    const clickx = e.offsetX; 
    // console.log(clickx);            // 66

    const getduration = getaudioscreen.duration; 
    // console.log(getduration);           // 286.069841

    getaudioscreen.currentTime = (clickx/width) * getduration;
    // console.log(getaudioscreen.currentTime);        // 138.8280110735294
}

getaudioscreen.addEventListener('timeupdate',updateprogress);
getaudioscreen.addEventListener('play',playaudio); 
getaudioscreen.addEventListener('pause',pauseaudio); 

playbtn.addEventListener('click',playandpauseaudio);
nextbtn.addEventListener('click',nextaudio);        //0 1 2 0 1 2
prevbtn.addEventListener('click',previousaudio);    //2 1 0 2 1 0   
stopbtn.addEventListener('click',stopaudio);  
getvolprogress.addEventListener('change',volumecontrol);
getprogress.addEventListener('click',progressaudioclick);






