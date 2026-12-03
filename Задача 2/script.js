const promocodeObj = {
    promocode: "PROM50",
    gift: "Скидка 50%"
};

const form = document.querySelector('.promo-form');
const input = document.querySelector('.promo-input');
const message = document.querySelector('.promo-message');

const applyPromocode = (promocode) => {
    form.classList.add('applied');
    input.value = promocode;
    message.textContent = `Промокод активирован. Ваш подарок: ${promocodeObj.gift}`;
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

    if (value !== promocodeObj.promocode) {
        resetPromocode();
        return;
    }

    localStorage.setItem('promocode', value);
    applyPromocode(value);
});

const savedPromocode = localStorage.getItem('promocode');

if (savedPromocode === promocodeObj.promocode) {
    applyPromocode(savedPromocode);
}
