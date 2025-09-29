// Закрытие шапки с теглайном
function tagline () {
    const closeTaglineBtn = document.querySelector('.tagline__close');
    // console.log(closeTaglineBtn); // Проверка, видит ли кнопку JS. В консоли отображается кнопка.

    const tagline = document.querySelector('.tagline');

    closeTaglineBtn.onclick = function() {
        tagline.remove();
    }

}

export default tagline;
