// Вывод сообщения в окне браузера
// alert("Привет. Мир!")
//console.log("Привет!")
/*
Многострочный комментарий


let x = 5;
let y = 3;
// let x = 3; // Ошибка
x = 3;		// правильно
console.log(x);

let name = prompt("Введите имя...");
alert("Привет, " + name);
*/


function filter1() {
	console.log("Вы нажали на кнопку1!");
	$(".card").show();
}
function filter2() {
	console.log("Вы нажали на кнопку2!");
	$(".card").hide();
	$(".minimalism").show();
}
function filter3() {
	console.log("Вы нажали на кнопку3!");
	$(".card").hide();
	$(".in_style").show();
}
function filter4() {
	console.log("Вы нажали на кнопку4!");
	$(".card").hide();
	$(".gift").show();
}

$(".filter1").click(filter1);
$(".filter2").click(filter2);
$(".filter3").click(filter3);
$(".filter4").click(filter4);



document.addEventListener('DOMContentLoaded', function() {
    // Делегирование событий - один обработчик для всех кнопок
    document.addEventListener('click', function(event) {
        const detailsBtn = event.target.closest('.details-btn');
        // ОТКРЫТИЕ - клик по кнопке "Подробнее"
        if (detailsBtn) {
            const modalId = detailsBtn.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
            event.preventDefault(); // предотвращаем переход по ссылке если это <a>
        }
        
        // ЗАКРЫТИЕ - клик по крестику
        if (event.target.matches('.modal__close')) {
            const modal = event.target.closest('.modal');
            closeModal(modal);
        }
        
        // ЗАКРЫТИЕ - клик по фону
        if (event.target.matches('.modal')) {
            closeModal(event.target);
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style="display: block;"]');
            openModals.forEach(modal => closeModal(modal));
        }
    });
    
    // Универсальная функция закрытия
    function closeModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
});