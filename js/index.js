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



