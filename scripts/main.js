let images =["https://cdn.pixabay.com/photo/2021/03/18/13/55/rose-6104910_1280.jpg",
    "https://hips.hearstapps.com/hmg-prod/images/dogs-with-short-legs-pomeranian-66f2f83e858ce.jpg",
    "https://www.wits.ac.za/media/wits-university/alumni/website-images-2019/careers/Witsgraduate-400x266.jpg",
    "https://imageio.forbes.com/specials-images/imageserve/647facd9f5654bc6b057b386/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds"
];


let index=0;
document.getElementById("prev").addEventListener("click", function() {
    index = (index -1+images.length)% images.length;
    document.getElementById("slider").src = images[index];

})

document.getElementById("next").addEventListener("click", function() {
    index = (index +1)% images.length;
    document.getElementById("slider").src = images[index];

})

setInterval(function (){
    index = (index +1)% images.length;
    document.getElementById("slider").src =
    images[index];
},2000)
