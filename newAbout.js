
const displayProduct =  document.querySelector('.carousel');
const alertDisplay = document.querySelector('.alert');

let carouselP = [
    {
    Id: 1,
    Headtext: 'Biography',
    Subtext: 'Know more about me Xua / Mango / Rasp',
    Image: 'Icons/1.jpg',
    color: "#B899CA",
    
    },
    {
    Id: 2,
    Headtext: 'Mission',
    Subtext: 'Aim about this company',
    Image: 'Icons/2.jpg',
    color: "#FF7879",
    description: 'My mission is to unite visual clarity with unwavering persistence. I dedicate myself to transforming complex information into intuitive, visual frameworks that drive understanding. Anchored by the mindset that every rejection is a stepping stone toward the right opportunity, I approach my work with focus, creativity, and resilience.'
    },
    {
    Id: 3,
    Headtext: 'Vision',
    Subtext: 'What I can See in my company',
    Image: 'Icons/6.jpg',
    color: "#971224",
    description: `To become a visionary learner and unshakeable achiever who brings ideas to life visually and turns every 'no' into the foundation for lasting success.`
    },
    {
    Id: 4,
    Headtext: 'Strength & Weaknesses',
    Subtext: 'Curious about my Personality? Come and Know it',
    Image: 'Icons/4.jpg',
    color: "#5F050E"
    },
    {
    Id: 5,
    Headtext: 'Philosophy',
    Subtext: 'Do you want to know my way of living?',
    Image: 'Icons/5.jpg',
    color: "#CBA19C"
    }

];

displayProduct.innerHTML = carouselP.map((product)=>{
    let {Id, Headtext, Subtext, Image, color} = product;

    return`<div class="carousel_product" style="--card-color: ${color};">
                                    <div class="carousel_productWrap">
                                        <div class="carouselImgWrap">
                                            <img src="${Image}" alt="" class="carouselImg">
                                        </div>
                                        <div class="textCarouselWrap">
                                            <h2 class="carouselHeadText">${Headtext}</h2>
                                            <div class="carouselSubText">${Subtext}</div>
                                            <div class="carouselBtnWrap">
                                                <button class="openCarouselBtn" data-button-id="${Id}">
                                                    <svg class="carouselBtnColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M7.83,13l5.6,5.6L12,20L4,12l8-8l1.43,1.4L7.83,11H20v2H7.83Z"/></svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>`;
}).join('');

document.querySelectorAll('.openCarouselBtn').forEach((button) =>{
    button.addEventListener('click', ()=>{
        const clickedId = Number(button.dataset.buttonId);
       
       // const data = button.dataset.button  
        const matchingItem = carouselP.find((product) => product.Id === clickedId);
        if (!matchingItem) return;
        let biographyHtml = matchingItem.Headtext === 'Biography' ? `
                                    <div class= "Biography">
                                        <h2 class="nameText">${matchingItem.Headtext}</h2>
                                        <h class="nameBrand color sizeText">Get to know me ! :</h>

                                        <p class="description">Preferred Names: Xua / Mango / Margaux</p>
                                        <p class="description">Pronouns: She / They</p>
                                        <p class="description">Sexual Orientation: Pansexual</p>
                                        <p class="description">Birthday: January 25, 2007</p>

                                        <h class="nameBrand color sizeText">What I'm Like</h>

                                        <p class="description">I'm a digital artist that loves to design people in pretty clothes :3</p>

                                        <h class="nameBrand color sizeText">Main Interest</h>

                                        <p class="description"> Mostly cosplay, rhythm games especially maimai, and Buy & Sell ^^</p>

                                       
                             </div> ` : '';
        let strengthHtml = matchingItem.Headtext === 'Strength & Weaknesses' ? `<div class="strengthWrap">
                                             <h2 class="nameText">${matchingItem.Headtext}</h2>
                                            <h class="nameBrand color sizeText">Personality Test (Big Five Inventory) My Character Strengths (VIA Strengths)</h>
                                            <p><a class="description slink" href="https://www.viacharacter.org/surveys/freeresults?sessionID=39960918" >Source: viacharacter.org</a></p>
                        
                                            <video class="personalityVideo" autoplay disablePictureInPicture >
                                                <source src="image/rasp.mp4" type="video/mp4">
                                            </video>
                                            <img src="Icons/Legend.jpg" alt="" class="legends">
                                            <p class="description">
                                                ❖ Curiosity - I find so many subjects and topics fascinating, and I'm always looking to explore and discover new things.

                                            </p>
                                            <p class="description">❖ Love - I deeply value close relationships, especially the ones where caring and sharing go both ways. Being close to the people in my life means a lot to me.</p>
                                            <p class="description">❖ Humor - I really enjoy laughing, teasing, and bringing smiles to people's faces. I like looking on the light side of things and making life a bit funnier.</p>
                                            <p class="description">❖ Fairness - I believe in treating everyone equally based on fairness and justice. I try not to let personal feelings bias my decisions, and I make sure everyone gets a fair chance.</p>
                                            <p class="description">❖ Honesty - I stick to speaking the truth, but more than that, I focus on being genuine and sincere in how I present myself. I don’t sugarcoat, and I take full responsibility for my feelings and actions.</p>
                                            <p class="description">❖ Bravery - I don't back down from threats, challenges, difficulties, or pain. I'm willing to speak up for what's right even when people disagree, and I stand by my convictions even if it makes me unpopular.</p>

                                            <div class="paddingSize">
                                              <h class="nameBrand color sizeText ">My Learning Style</h>
                                            </div>
                                            <p class="description">
                                            My learning style preference is Visual. Personally, having a visual learning style basically means I learn way better when I can actually see what I'm studying like using pictures, diagrams, and videos.

                                            </p>
                                        </div>` : '';
        let philosophyHtml = matchingItem.Headtext === 'Philosophy' ? `     
        
                                
                                            <div class="paddingSize">
                                              <h class="nameBrand color sizeText ">Personal Values or Life Philosophy</h>
                                            </div>
                                            <p class="description">
                                            Don’t let every rejection drain your whole mood, if only you could count how close each rejections actually bring you to success, maybeit isn’t bad afterall.
                                            </p>
                          
                                            
                                       `
                                            
                                            : '';
        let missionHtml = (matchingItem.Headtext === 'Mission' || matchingItem.Headtext === 'Vision') ?`
                           
                                <h2 class="nameText">${matchingItem.Headtext}</h2>
                                <p class="description">${matchingItem.description}</p>
                               
                          ` : ' ';

        alertDisplay.innerHTML = `
                <div class="alertW">
                <div class="alertFront">
                    <div class="alertGrid">
                        <div class="alertSection1">
                            <button class="alertClose">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/></svg>
                            </button>
                        </div>
                        <div class="alertSection2HH">
                           
                            <div class="aboutImgWrapper">
                                <img src="${matchingItem.Image}" alt="" class="aboutImg">
                            </div>
                            <div class="secondSection">
                                 <div class="containerSection2">
                                  <div class="alertSection2Wrap">
                                <div class="alertProfileWrap">
                                    <div class="alertProfile"></div>
                                </div>
                                <div class="raspTextWrap">
                                    <h class="nameBrand color rasp">Raspbunn</h>
                                    <p class="atRasp">@rcspbunn</p>
                                </div>
                                </div>
                                <div class="nameAbout">
                                   
                                    ${biographyHtml}
                                    ${strengthHtml}
                                    ${philosophyHtml}
                                    ${missionHtml}
                                </div>
                            </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        `;



     
    })
});

document.querySelectorAll(".carousel").forEach(carousel =>{
    const items = carousel.querySelectorAll(".carousel_product");
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');

    const buttonsHtml = Array.from(items, () =>{
        return `<span class="carousel_button"></span>`;
    });
   
   carousel.insertAdjacentHTML("beforeend",
    `<div class="carousel_nav"> 
        ${buttonsHtml.join("")}
     <div>
    `);

    const buttons = document.querySelectorAll(".carousel_button");
    let slideIndex = 0;
    let intervalId = null;

    buttons.forEach((button, i) => {
        button.addEventListener("click", () => {
         const direction = i < slideIndex ? 'prev' : 'next';
            showSlide(i, direction);
            resetTimer();
        });
    });

    function showSlide(index, direction = 'next'){
        if (index >= items.length) slideIndex = 0;
        else if (index < 0) slideIndex = items.length -1;
        else slideIndex = index; 

        //unselecting
        items.forEach(item => {
            item.classList.remove("selectedItem", "slide-next", "slide-prev");
            item.style.order = "";
        });
        buttons.forEach(button => button.classList.remove("selectedBtn"));

        // Show 3 consecutive slides
        const visibleCount = Math.min(3, items.length);
        const animClass = direction === 'prev' ? 'slide-prev' : 'slide-next';

        for (let offset = 0; offset < visibleCount; offset++) {
            const currentIdx = (slideIndex + offset) % items.length;
            const currentItem = items[currentIdx];
            
            currentItem.classList.add("selectedItem");
            currentItem.style.order = offset;

            // Force reflow so the animation replays cleanly every click
            void currentItem.offsetWidth;
            currentItem.classList.add(animClass);
        }

        buttons[slideIndex].classList.add("selectedBtn");
    }



    if (prev) {
        prev.addEventListener("click", () => {
            showSlide(slideIndex - 1, 'prev');
            resetTimer();
        });
    }

    if (next) {
        next.addEventListener("click", () => {
            showSlide(slideIndex + 1, 'next');
            resetTimer();
        });

    }

    //let intervalId = setInterval(() => showSlide(slideIndex + 1), 5000);

    function resetTimer() {
        clearInterval(intervalId);
        intervalId = setInterval(() => showSlide(slideIndex + 1, 'next'), 5000);
    }
    showSlide(0,'next');
});
