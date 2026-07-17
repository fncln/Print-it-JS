const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]
console.log(slides.length);
/* Résultat attendu : 4 */

/* Récupération des flèches du carrousel */
const arrowLeft = document.querySelector('.arrow_left');
const arrowRight = document.querySelector('.arrow_right');

/* Récupération du conteneur des points */
const dotsContainer = document.querySelector('.dots');

/* Récupération de l'image et du texte du carrousel */
const bannerImage = document.querySelector('.banner-img');
const bannerText = document.querySelector('#banner p');

/* Variable pour suivre l'index de la slide actuelle */
let currentSlide = 0; 

/* Boucle du tableau "slides" pour créer un point par image */
for (let i = 0; i < slides.length; i++) {
	/* Création d'un élément div pour chaque point */
	const dot = document.createElement('div');

	/* Ajout de la classe CSS de base 'dot' à chaque point */
	dot.classList.add('dot');

	/* Ajout de la classe CSS 'dot_selected' au premier point */
	if (i === 0) {
        dot.classList.add('dot_selected');
    }

	/* Ajout des points au conteneur de points */
	dotsContainer.appendChild(dot);
}

function updateCarousel() {
	/* Mise à jour de l'image et du texte du carrousel en fonction de l'index actuel */
	bannerImage.src = `assets/images/slideshow/${slides[currentSlide].image}`;
	bannerText.innerHTML = slides[currentSlide].tagLine;
	/* Mise à jour de la classe CSS 'dot_selected' pour le point correspondant à l'image actuelle */
	const dots = document.querySelectorAll('.dot');
	dots.forEach((dot, index) => { 
		if (index === currentSlide) {
			dot.classList.add('dot_selected'); 
		} else {
			dot.classList.remove('dot_selected');
		}
	});
}


/* Ecoute et test du click sur la flèche gauche */
arrowLeft.addEventListener('click', () => {
	/* Décrémentation de l'index de la slide actuelle */
	currentSlide--;
	/* bouclage de l'index si on dépasse les limites du tableau */
	if (currentSlide < 0) {
		currentSlide = slides.length - 1; 
	}
	/* Appel de la fonction  pour appliquer les changements visuels du carrousel */
	updateCarousel();
	console.log('Flèche gauche cliquée. Slide :', currentSlide);
});

/* Ecoute et test du click sur la flèche droite */
arrowRight.addEventListener('click', () => {
	/* Incrémentation de l'index de la slide actuelle */
	currentSlide++;
	/* bouclage de l'index si on dépasse les limites du tableau */
	if (currentSlide >= slides.length) {
		currentSlide = 0;
	}
	/* Appel de la fonction  pour appliquer les changements visuels du carrousel */
	updateCarousel();
	
	console.log('Flèche droite cliquée. Slide :', currentSlide);
});

