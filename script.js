let popped = 0;

const surprises = [
    { img: "image (1).jpg", text: "Happy Birthday to my favorite person ❤️. I hope your day is as beautiful as your heart" },
    { img: "image (3).png", text: "Apki masomiyat ek bacha ki tarah hai ✨. Aap jitni pyari ho utni hi badmaas ho" },
    { img: "image (5).png", text: "Mujha meri badmas bhoot bhot bhot bhot bhot bhot bhot pasand hai ✨🤭" },
    { img: "image (4).png", text: "If I could give you one gift today, it would be the ability to see yourself through my eyes—then you’d know how truly incredible you are 💖" },
    { img: "image (2).png", text: "Mujha apka nature bhot acha lagta hai, apka dil bhot saaf hai ❤️. Aap hmesha aisa hi rehna"}
];

function startMagic() {

    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");

    // 🎵 Start background music
    const music = document.getElementById("bgMusic");
    if (music) {
        music.volume = 0.4; // adjust volume
        music.play().catch(()=>{});
    }

}

function popBalloon(index, element) {

    // Prevent double clicking the same balloon
    if (element.classList.contains('pop')) return;

    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");
    const popupText = document.getElementById("popupText");

    // Set popup content
    popupImg.src = surprises[index].img;
    popupText.innerText = surprises[index].text;

    // Show popup
    popup.style.display = "block";

    // Play sound
    const sound = document.getElementById("popSound");
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("Sound play blocked by browser"));
    }

    // Pop animation
    element.classList.add("pop");

    // Increase popped balloon count
    popped++;
}

function closePopup() {

    document.getElementById("popup").style.display = "none";

    if (popped === 5) {
        setTimeout(showFinalPage, 500);
    }

}

function showFinalPage() {

    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");

    document.getElementById("finalMessage").innerText = finalText;

    const confettiSound = document.getElementById("confettiSound");
    if(confettiSound){
        confettiSound.currentTime = 0;
        confettiSound.play().catch(()=>{});
    }

    confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.6 }
    });

}

const finalText = `Bhagwan apko hmesha khush rakhe apko kabhi koi problem na ho 💖.Bhagwan aapko duniya ki saari khushiyan de… aur mujhe bas aap 😊. Among all the blessings in my life, you are the most beautiful gift I’ve ever received 💌. Bhagwan kare humdono hmesha aisa hi sath rahe ✨💫.
Mujha aap bhot bhot bhot pyari lagti ho par thodi se badmaas bhi ho 😅. Apki smile dekhkar meri sari problem khatam ho jati hai ❤️. Ya maat sochna ki aap mera sath kuch galat kar rahi ho. Humdono bhot acha dost hai.Agar kuch jyada bol diya ho to sorry. I Love You ❤️.`;