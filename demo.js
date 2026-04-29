function set_alarm() {
    let present = new Date();// date neyar syntex
    let carentTime =  present.getHours()+ ":"+ present.getMinutes(); // date ke hour and minute e set kora , seta user er deya time er shate mile jay.
    const alarmSet = document.getElementById('time_area').value; // user time
    if (carentTime === alarmSet) {
          const audio = new Audio("alarm.wav");
        audio.play() ;// audio pay korar jonno
    }
}
setInterval(set_alarm, 2000);// funtion ke bar bar check korar korar jonno