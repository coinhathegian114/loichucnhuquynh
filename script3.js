// tạo sao nền
for(let i=0;i<50;i++){
  let star=document.createElement("div");
  star.className="star";
  star.style.top=Math.random()*100+"%";
  star.style.left=Math.random()*100+"%";
  star.style.animationDelay=Math.random()*3+"s";
  document.body.appendChild(star);
}

const wishes=[
{
title:"Nuôi Như Quynhh đó",
text:"Trước đó có nói rồi nếu tương lai tui đủ sức nuôi được Nhu Quynhh thì tui sẽ nuôi chị, chị cũng đồng ý rồi không được nuốt lời đâu. Sợ chưa đùa đấy chị còn có thanh xuân của chị chớ😂. Còn mong mún đi chơi với Nhu Quynhh nữa, hồi chị bảo qua Thái Bình lúc đó không gặp giờ tiếc vãi. À tết ai đó còn hứa cho tui cái Avatar mới á nha",
},
];

function openWish(index){
  document.getElementById("wishTitle").innerText=wishes[index].title;
  document.getElementById("wishText").innerText=wishes[index].text;
  document.getElementById("popup").classList.add("active");
}

function closeWish(){
  document.getElementById("popup").classList.remove("active");
}
function goNext(){
  window.location.href = "index.html";
}
