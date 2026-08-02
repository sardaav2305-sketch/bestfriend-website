const defaults={
story:"• We met...\n• First adventure...\n• Fun memories...",
letter:"Dear Best Friend,\n\nThank you for always being there. ❤️"
};
function load(){
story.value=localStorage.story||defaults.story;
letter.value=localStorage.letter||defaults.letter;
disable();
}
function disable(){document.querySelectorAll('textarea').forEach(t=>t.disabled=true)}
function enable(){document.querySelectorAll('textarea').forEach(t=>t.disabled=false)}
function toggleEdit(){
if(story.disabled){enable();alert("Edit mode enabled. Click OK after editing, then refresh will keep changes automatically.");}
else{localStorage.story=story.value;localStorage.letter=letter.value;disable();alert("Saved!");}
}
window.onload=load;
