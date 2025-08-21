const sports = document.querySelector("#sports");
sports.addEventListener("click", (e)=>{
    console.log(`${e.target.getAttribute("id")} is clicked`);
    const target = e.target;
    console.log(target)
    const bg = target.matches("li") && target.style.backgroundColor !== "grey"? "grey": "inherit";
    target.style.backgroundColor = bg
    
})
const newsport = document.createElement("li");
newsport.textContent = "Rugby" 
newsport.setAttribute("id", "rugby")
sports.appendChild(newsport)