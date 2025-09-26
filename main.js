
let btn= document.querySelectorAll("button");
btn.forEach(item=>{
    item.addEventListener("click",()=>{
        speakText(item.innerHTML);
    })
})




function speakText(text) {
    window.speechSynthesis.cancel();
    var msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = 'en-US';
    window.speechSynthesis.speak(msg);
}
document.onkeydown = function(e) {
  if (e.keyCode == 123) { // F12
    return false;
  }
  if (e.ctrlKey && (e.keyCode === 85)) { // Ctrl+U
    return false;
  }
};

document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

