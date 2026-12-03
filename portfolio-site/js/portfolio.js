const logoImages=[

	"image/ロゴマーク1.png",
	"image/ロゴマーク2.png",
	"image/ロゴマーク3.png"

];																		/*ロゴマーク画像一覧*/
            
const flyerImages = [

	"image/本チラシ.png",
	"image/酔族館_初報.png",
	"image/酔族館チラシ2.png",
	"image/酔族館チラシ3.png",
	"image/酔族館チラシ4.png",
	"image/酔族館チラシ5.png"

];																		/*本チラシ画像一覧*/


const galleries={

	logo:{

		images:logoImages,
		element:document.getElementById("logo-slide")

	},

	flyer:{

		images:flyerImages,
		element:document.getElementById("flyer-slide")

	}

};																		/*画像一覧と表示用画像をまとめる*/


/*拡大画面の取得*/
const images=document.querySelectorAll(".zoom-img");
const modal=document.getElementById("image-big");
const modalImage=document.getElementById("big-image");

/*拡大中の画像一覧と番号*/
let currentGallery=null;
let currentIndex=0;


function changeGallery(index, direction){

	if(currentGallery === null){

		return;

	}

const gallery=galleries[currentGallery];

currentIndex=index;

gallery.element.src=gallery.images[currentIndex];
modalImage.src=gallery.element.src;

modalImage.classList.remove("slide-next", "slide-prev");				/*アニメーションをリセット*/

void modalImage.offsetWidth;											/*アニメーションを再実行*/

if(currentGallery==="flyer" || currentGallery==="logo"){

	if(direction==="next"){

		modalImage.classList.add("slide-next");

	}else if(direction==="prev"){

		modalImage.classList.add("slide-prev");
	}

	}

}

images.forEach(function(image){

	image.addEventListener("click",function(){

		if(image.id === "logo-slide"){

			currentGallery = "logo";

		}																/*ロゴマークか酔族館チラシか判定*/

		else if(image.id === "flyer-slide"){

			currentGallery="flyer";

		}else{

			currentGallery=null;

		}																/*画像クリックでズーム*/


	/*拡大画像設定*/
	modalImage.src=image.src;
	modalImage.alt=image.alt;


	modal.classList.remove("logo-modal","flyer-modal");

	if(currentGallery === "logo"){

		modal.classList.add("logo-modal");

	}

	if(currentGallery === "flyer"){

		modal.classList.add("flyer-modal");

	}																	/*矢印の表示対象切り替え*/


	if(currentGallery !== null){

		const gallery=galleries[currentGallery];

		currentIndex=gallery.images.indexOf(

			gallery.element.getAttribute("src")

		);

		if(currentIndex < 0){

			currentIndex=0;

		}

	}																	/*表示している画像の番号を取得*/


modal.style.display="flex";

requestAnimationFrame(function(){

	requestAnimationFrame(function(){

		modal.classList.add("show");

	});

});

});

});																		/*拡大画面を表示*/


modal.addEventListener("click",function(event){

	if(event.target === modal){

		modal.classList.remove("show");

		setTimeout(function(){

			modal.style.display="none";

		},400);

	}

});																		/*背景をクリックで閉じる*/


const modalPrevButton=document.querySelector(".slider-button.prev");

modalPrevButton.addEventListener("click",function(event){

	event.stopPropagation();

	if(currentGallery === null){

		return;

	}

	currentIndex--;

	if(currentIndex < 0){

		currentIndex=galleries[currentGallery].images.length - 1;

	}

	changeGallery(currentIndex,"prev");

});																		/*拡大画面の左矢印*/


const modalNextButton=document.querySelector(".slider-button.next");

modalNextButton.addEventListener("click",function(event){

	event.stopPropagation();

	if(currentGallery === null){

		return;

	}

	currentIndex++;

	if(currentIndex >= galleries[currentGallery].images.length){

		currentIndex=0;

	}																	/*拡大画面の右矢印*/

	changeGallery(currentIndex,"next");

});