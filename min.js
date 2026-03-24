let slider = document.querySelector(".slider");
let slides = document.querySelector(".slides");
let slidesWidth = slides.firstElementChild.clientWidth;
let dotsContainer = document.querySelector(".dots-container");
let indexContainer = document.querySelector(".dots-numbers-container-index");
let countContainer = document.querySelector(".dots-numbers-container-count");
let intervalId;
let currentSlideIndex;
function creatDots(){

    countContainer.textContent = padNumber(slides.childElementCount)
    for(let i =0 ; i<slides.childElementCount;i++){
        let dot = document.createElement("span")
        dot.dataset.index=i
        dot.classList.add("dot");
        dotsContainer.appendChild(dot)
    }
}
function goTOSlide(index){
    currentSlideIndex=index
    let slidePosition = 100*index
    slides.style.transform = `translateX(-${slidePosition}%)`;
    setActive(index)
  
}
function padNumber(number){
    return number.toString().padStart(2,"0")
  
}
function startAutoScroll(){
    intervalId = setInterval(function(){
        currentSlideIndex = (currentSlideIndex + 1) % slides.childElementCount;
        goTOSlide(currentSlideIndex);
    }, 3000);
    }
     function setActive(index){
        let dots = document.querySelectorAll(".dot")
        dots.forEach(dot => {
            dot.classList.remove("active")
        })
dots[index].classList.add("active")
indexContainer.textContent = padNumber(index +1)

     }
     creatDots()
goTOSlide(0)

startAutoScroll()
let dotElements = document.querySelectorAll(".dot")
dotElements.forEach(dot => {
    dot.addEventListener("click",function(){
    clearInterval(intervalId)
    goTOSlide(Number(this.dataset.index))
  
        startAutoScroll()
    })
})

/* ===== SEARCH FUNCTIONALITY ===== */
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// Карта ігор з назвами та ID секцій
const gamesMap = {
    'дино': 'dino',
    'dino': 'dino',
    'динозавр': 'dino',
    'динозавр': 'dino',
    'кольори': 'color',
    'color': 'color',
    'color-game': 'color',
    'колір': 'color',
    'гра в кольори': 'color',
    'пін-понг': 'ping-pong',
    'ping-pong': 'ping-pong',
    'ping pong': 'ping-pong',
    'пінпонг': 'ping-pong',
    'pingpong': 'ping-pong',
    'top-games': 'top-games',
    'топ ігри': 'top-games',
    'лучшие игры': 'top-games',
    'найкращі': 'top-games',
    'snake': 'top-games',
    'змія': 'top-games',
    'pac-man': 'top-games',
    'пакман': 'top-games',
    '2048': 'top-games',
    'агарио': 'top-games',
    'agar.io': 'top-games',
    'flappy': 'top-games',
    'flappy bird': 'top-games',
};

function searchGame() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        alert('Введіть назву гри для пошуку');
        return;
    }
    
    // Пошук по клавішам карти гри
    const sectionId = gamesMap[query];
    
    if (sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            // Плавна прокрутка до знайденої гри
            section.scrollIntoView({ behavior: 'smooth' });
            
            // Виділення знайденої гри
            section.style.animation = 'highlight 0.6s ease-out';
            
            // Очищення поля пошуку
            searchInput.value = '';
        }
    } else {
        alert(`На жаль, гра "${searchInput.value}" не знайдена. Спробуйте:\n- дино\n- color-game\n- ping-pong\n- top-games\n- snake\n- pac-man\n- 2048\n- flappy bird`);
    }
}

// Пошук при натисканні на кнопку
searchBtn.addEventListener('click', searchGame);

// Пошук при натисканні Enter в поле введення
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchGame();
    }
});
 