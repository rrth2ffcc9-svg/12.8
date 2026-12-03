const giftArr = [
    {
        title: "Скидка 20% на первую покупку в нашем магазине!",
        icon: "img/discount.svg"
    },
    {
        title: "Скидка 10% на всё!",
        icon: "img/discount_2.svg"
    },
    {
        title: "Подарок при первой покупке в нашем магазине!",
        icon: "img/gift.svg"
    },
    {
        title: "Бесплатная доставка для вас!",
        icon: "img/delivery.svg"
    },
    {
        title: "Сегодня день больших скидок!",
        icon: "img/discount_3.svg"
    }
];

const popup = document.querySelector('.popup');
const popupIcon = document.querySelector('.popup-icon');
const popupTitle = document.querySelector('.popup-title');

const { title, icon } = giftArr[Math.floor(Math.random() * giftArr.length)];

popupIcon.src = icon;
popupTitle.textContent = title;

setTimeout(() => {
    popup.style.display = 'flex';
}, 3000);

popup.addEventListener('click', (e) => {
    if (!e.target.classList.contains('popup-btn')) return;
    popup.remove();
});
