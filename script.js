
let musicStarted = false;

function playMusic(){
    if(!musicStarted){
        let music = document.getElementById("bgMusic");
        music.play();
        musicStarted = true;
    }
}
let light = document.createElement("div");
light.className = "light";
document.body.appendChild(light);
// Hoa đào rơi
for(let i=0;i<25;i++){
    let flower=document.createElement("div");
    flower.className="flower";
    flower.innerHTML="🌸";

    flower.style.left=Math.random()*100+"vw";
    flower.style.top=Math.random()*100+"vh"; // random vị trí ban đầu
    flower.style.fontSize=(15+Math.random()*20)+"px";

    let duration = 5 + Math.random()*5;
    flower.style.animationDuration = duration + "s";

    // random thời gian trễ để không rơi cùng lúc
    flower.style.animationDelay = (-Math.random()*duration) + "s";

    document.body.appendChild(flower);
}
// Đèn lồng random khắp nền
for(let i=0;i<8;i++){
    let lantern=document.createElement("div");
    lantern.className="lantern";
    lantern.innerHTML="🏮";

    lantern.style.left=Math.random()*100+"vw";
    lantern.style.top=Math.random()*100+"vh";

    lantern.style.fontSize=(30+Math.random()*40)+"px";
    lantern.style.opacity=0.6 + Math.random()*0.4;

    lantern.style.animationDuration=(2+Math.random()*3)+"s";

    document.body.appendChild(lantern);
}
// Hạt vàng
for(let i=0;i<40;i++){
    let sparkle=document.createElement("div");
    sparkle.className="sparkle";
    sparkle.style.left=Math.random()*100+"vw";
    sparkle.style.top=Math.random()*100+"vh";
    document.body.appendChild(sparkle);
}
function checkPassword(){
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("loginMsg");

    if(pass === "19102009"){
        localStorage.setItem("unlocked", "true");
        document.getElementById("overlay").style.display="none";
    }else{
        msg.innerText = "Biết ngay là sai, trả lời câu hỏi này đi";

        document.querySelector("#login button").disabled = true;

        setTimeout(function(){
            document.getElementById("login").style.display="none";
            document.getElementById("challenge").style.display="block";
            document.querySelector("#login button").disabled = false;
        },1500);
    }
}

function checkAnswer(){
    let ans = document.getElementById("answer").value;
    let msg = document.getElementById("challengeMsg");

    if(ans == "19102009"){
        msg.innerText = "Dạ đúng rồi chị đẹp cute 😎";

        setTimeout(function(){
            // reset input
            document.getElementById("answer").value = "";
            document.getElementById("password").value = "";
            document.getElementById("loginMsg").innerText = "";
            document.getElementById("challengeMsg").innerText = "";

            // quay lại màn mật khẩu
            document.getElementById("challenge").style.display="none";
            document.getElementById("login").style.display="block";
        },1500);

    }else{
        msg.innerText = "Dùng máy tính đc mờ";
    }
}
window.onload = function () {
    if (localStorage.getItem("unlocked") === "true") {
        document.querySelector(".overlay").style.display = "none";
    }
};
