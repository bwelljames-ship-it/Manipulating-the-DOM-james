//ELEMENTS from doms
const pageTitle = document.getElementById("title");
const TitleBtn = document.getElementById("title-btn");






//
TitleBtn.addEventListener("click", () => {
    if(pageTitle.innerText === "Dom")
    {
        pageTitle.innerText = "WOW! it worked, Nice job for making it James";
    }else {
        pageTitle.innerText = "Dom";
    }
});