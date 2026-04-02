const pictures = [
	{
		artist: "Steve Green'hitch",
		date: "October 26 2016",
		title: "Mountain Lake",
		img: "assets/forest.jpg",
	},
	{
		artist: "John Rocks",
		date: "November 02 2026",
		title: "Pacfic Ocean",
		img: "assets/ocean.jpg",
	},
	{
		artist: "Suzy Fallia",
		date: "April 01 1999",
		title: "Oregon Falls",
		img: "assets/waterfall.jpg",
	},
	{
		artist: "Elisabeth Hickio",
		date: "March 12 2012",
		title: "Down The Road",
		img: "assets/hiking.jpg",
	},
	{
		artist: "Miranda Brand",
		date: "June 06 2018",
		title: "Mediteranean Sea",
		img: "assets/sea.jpg",
	},
];
const carouselBTNS = document.querySelectorAll(".carousel-btn");
const btnDescription = document.querySelector(".carousel-btn-description");
const H2Text = document.querySelector("h2");
const H3Text = document.querySelector("h3");
const PPText = document.querySelector("p");

for (let i = 0; i < carouselBTNS.length; i++) {
	carouselBTNS[i].addEventListener("click", () => {
		let h2 = "";
		let h3 = "";
		let pp = "";
		for (let i = 0; i < pictures.length; i++) {
			h2 = pictures[i].title;
			h3 = pictures[i].artist;
			pp = pictures[i].date;
		}
		H2Text.textContent = h2;
		H3Text.textContent = h3;
		PPText.textContent = pp;
		carouselBTNS[i].appendChild(btnDescription);
		carouselBTNS[i].appendChild(H2Text);
		x;
		carouselBTNS[i - 1].classList.remove("carousel-btn-active");
		carouselBTNS[i].classList.add("carousel-btn-active");
	});
}

// setTimeout(() => {
// 	carouselBTNS[i - 1].classList.remove("carousel-btn-active");
// 	carouselBTNS[i].classList.add("carousel-btn-active");
// }, 250);
