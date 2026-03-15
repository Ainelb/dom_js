let state = 0;
function next_light(){
    document.getElementById("red").style.background = "gray";
    document.getElementById("yellow").style.background = "gray";
    document.getElementById("green").style.background = "gray";

    if(state === 0){
        document.getElementById("red").style.background = "red";
    }

        if(state === 1){
        document.getElementById("yellow").style.background = "orange";
    }

        if(state === 2){
        document.getElementById("green").style.background = "green";
    }

    state++;
    if(state > 2){
        state = 0;
    }
}