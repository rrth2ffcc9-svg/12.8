const promocodeArr = [
    {
        promocode: 'PROM10',
        gift: "Скидка 10%"
    },
    {
        promocode: 'PROM50',
        gift: "Скидка 50%"
    },
    {
        promocode: 'GIFT',
        gift: "Подарок в корзине"
    }
];

const form = document.querySelector('.promo-form');
const input = document.querySelector('.promo-input');
const message = document.querySelector('.promo-message');

const applyPromocode = ({ promocode, gift }) => {
    form.classList.add('applied');
    input.value = promocode;
    message.textContent = `Промокод активирован. Ваш подарок: ${gift}`;
};

const resetPromocode = () => {
    form.classList.remove('applied');
    form.reset();
    message.textContent = '';
    localStorage.removeItem('promocode');
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const { promocode } = Object.fromEntries(new FormData(form).entries());
    const value = promocode.trim().toUpperCase();
    const found = promocodeArr.find((item) => item.promocode === value);

    if (!found) {
        resetPromocode();
        return;
    }

    localStorage.setItem('promocode', found.promocode);
    applyPromocode(found);
});

const savedPromocode = localStorage.getItem('promocode');
const savedGift = promocodeArr.find((item) => item.promocode === savedPromocode);

if (savedGift) {
    applyPromocode(savedGift);
}
