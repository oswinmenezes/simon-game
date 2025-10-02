var level=1;
const colors=[];
const user=[];
function randomNum(){
    return Math.floor((Math.random()*4)+1);
}
function blink(rand){
    switch(rand){
        case 1:
            $(".green").addClass("pressed")
            setTimeout(function(){
                var green_audio = new Audio("./sounds/green.mp3");
                green_audio.play();
                $(".green").removeClass("pressed");
                colors.push("green");
            },500);
            break;
        case 2:
            $(".red").addClass("pressed")
            setTimeout(function(){
                var red_audio = new Audio("./sounds/red.mp3");
                red_audio.play();
                $(".red").removeClass("pressed");
                colors.push("red");
            },500);
            break;
        case 3:
            $(".yellow").addClass("pressed")
            setTimeout(function(){
                var yellow_audio = new Audio("./sounds/yellow.mp3");
                yellow_audio.play();
                $(".yellow").removeClass("pressed");
                colors.push("yellow");
            },500);
            break;
        case 4:
            $(".blue").addClass("pressed")
            setTimeout(function(){
                var blue_audio = new Audio("./sounds/blue.mp3");
                blue_audio.play();
                $(".blue").removeClass("pressed");
                colors.push("blue");
            },500);
            break;
        }
}
function gameStart(){
    $("body").css("backgroundColor","#011F3F");
    colors.length=0;
    user.length=0;
    for(let i=0;i<level;i++){
        setTimeout(function(){
            let rand=randomNum();
            blink(rand);
        },i*700);
    }
}
$(".startBtn").on("click",gameStart);
$(".startBtn").on("click",function(){
    $("h1").text("Level-"+level);
    level=1;
});
$(".btn").on("click",function(){
    const userColor=$(this).attr("class").split(" ")[1];
    user.push(userColor);

    $(this).addClass("pressed");
    let self=$(this);
    setTimeout(function(){
        self.removeClass("pressed");
    },300);
       
    const currIndex=user.length-1;
    if(colors[currIndex]!==user[currIndex]){
        var wrong_audio = new Audio("./sounds/wrong.mp3");
        wrong_audio.play();
        $("body").css("backgroundColor","red");
        $("h1").text("You Lost");
        level=1;
        return;
    }
    if(user.length===colors.length){
        level++;
        setTimeout(function(){
            $("h1").text("Level-"+level);
            gameStart();
        },1000);
    }
    
});
        