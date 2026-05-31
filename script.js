document.getElementById("generate").addEventListener("click",async() =>{
    const memeImg = document.getElementById("meme")
    const generatebtn = document.getElementById("generate")

    memeImg.src="";
    generatebtn.disabled = true;
    generatebtn.textContent="Loading.."


    try{
        const response = await fetch("https://meme-api.com/gimme");
        const data = await response.json();

        if(data.url){
            memeImg.src=data.url;
        }else{
            throw new error("No meme url found in response");
        }
    }catch(error){
        console.error(error);
        alert("Failed to load meme. Please try again.")
    }finally{
        generatebtn.disabled=false;
        generatebtn.textContent="Get Meme";
    }
});

