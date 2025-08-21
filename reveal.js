const revealBtn = document.querySelector(".reveal-btn");
const hiddenContent = document.querySelector(".hidden-content");

revealBtn.addEventListener("click", (e)=>{
    hiddenContent.classList.toggle("hidden")
    if (hiddenContent.classList.contains("hidden")){
        e.target.textContent = "Reveal More"
    }else{
        e.target.textContent = "Hide"
    }
})
