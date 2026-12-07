window.addEventListener('DOMContentLoaded', () => {
    new Burger();
    new Service();
    new Accordion();
    new Contacts();

    getDescription();
});

class Burger {
    constructor () {
        this.burger = document.getElementById('burger');
        this.nav = document.getElementById('nav');

        this._init();
    }

    _init = () => {
        document.addEventListener('click', (event) => {
            if ((event.target === this.burger || [...this.burger.children].some(el => el === event.target))
                && ![...this.burger.classList].includes('active')) {
                    this.burger.classList.add('active');
                    this.nav.classList.add('active');
                    return;
            } else if ((event.target === this.burger || [...this.burger.children].some(el => el === event.target))
                && [...this.burger.classList].includes('active')) {
                    this.burger.classList.remove('active');
                    this.nav.classList.remove('active');
                    return;
            } else {
                this.burger.classList.remove('active');
                this.nav.classList.remove('active');
            }
        });
    }
}

class Service {
    constructor() {
        this.serviceBtnsContainer = document.querySelector('#service-btns');
        this.btns = this.serviceBtnsContainer.querySelectorAll('.service-btn');
        this.serviceCardsWrapper = document.querySelector('#service-cards');
        this.maxActiveTypes = 2;
        this.activeFilters = [];

        this._init();
    }

    _init = () => {
        this.serviceBtnsContainer.addEventListener('click', ({target}) => {
            if (target.classList.contains('service-btn')) {
                this._checkFilters(target);
                this._checkBtns();
                this._checkCards();
            }
        });
    }

    _checkBtns = () => {
        this.btns.forEach(btn => {
            if (this.activeFilters.some(f => btn.dataset.type === f)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    _checkCards = () => {
        [...this.serviceCardsWrapper.getElementsByClassName('card')].forEach(element => {
            if (this.activeFilters.length === 0 || this.activeFilters.some(f => f === element.dataset.type)) {
                element.classList.remove('blur');
            } else {
                element.classList.add('blur');
            }
        });
    }

    _checkFilters = (target) => {
        if (this.activeFilters.includes(target.dataset.type)) {
            this.activeFilters = this.activeFilters.filter(f => f !== target.dataset.type);
        } else {
            this.activeFilters.push(target.dataset.type);
        }

        if (this.activeFilters.length > this.maxActiveTypes) {
            this.activeFilters.shift();
        }
    }
}

class Accordion {
    constructor() {
        this.accordionWrapper = document.querySelector('.accordion-container');

        this._init();
    }

    _init = () => {
        this.accordionWrapper.addEventListener('click', (e) => {
            const { target } = e;
            if ([...target.classList].includes('accordion-btn')) return;
            
            e.preventDefault();
            
            const closest = target.closest('.accordion-details');
            const isDetailsBar = [...target.classList].includes('accordion-details')
                || [...closest.classList].includes('accordion-details');

            if (isDetailsBar) {
                if (!target.open && !closest.open) {
                    this._closeAllTabs();
                    target.setAttribute('open', true);
                    closest.setAttribute('open', true);
                } else if (!!target.open || !!closest.open) {
                    this._closeAllTabs();
                    target.open = false;
                    closest.open = false;
                } else {
                    closest.setAttribute('open', true);
                }
            }
            
        });
    }

    _closeAllTabs = () => {
        this.accordionWrapper.querySelectorAll('.accordion-details').forEach(el => {
            el.open = false
        });
    }
}

class Contacts {
    constructor() {
        this.container = document.querySelector('#contacts');
        this.header = document.querySelector('#contacts-header');
        this.select = this.container.querySelector('#contacts-select');
        this.list = this.container.querySelector('#contacts-select-list');
        this.city = this.container.querySelector('#city');
        this.cities = [
            ['Yonkers, NY', '+1 914 678 0003', '511 Warburton Ave'],
            ['Canandaigua, NY', '+1 585 393 0001', '151 Charlotte Street'],
            ['Sherrill, NY', '+1 315 908 0004', '14 WEST Noyes BLVD'],
            ['New York City', '+1 212 456 0002', '9 East 91st Street'],
        ];
        this.cityVal = '';
        this.cityNum = '';
        this.cityFrame = this.container.querySelector('#contacts-city-frame');
        this.cta = this.container.querySelector('#contacts-city-btn');

        this._init();
    }

    _init = () => {
        this.select.addEventListener('click', ({ target }) => {
            this._checkBtn(target);
        });
        this.list.addEventListener('click', ({ target }) => {
            if (target.dataset.city && target.dataset.city !== this.cityVal) {
                this.cityVal = target.dataset.city;
                this._onCityChange();
            }
        });
    }

    _checkBtn = (target) => {
        const closest = target.closest('#contacts-select');

        if ([...target.classList].includes('active') || [...closest.classList].includes('active')) {
            closest.classList.remove('active');
        } else {
            closest.classList.add('active');
        }
    }

    _onCityChange = () => {
        const [city, tel, address] = this.cities.find(([c]) => c === this.cityVal);
        this.cityNum = tel;

        this.city.innerText = this.cityVal;
        this.cityFrame.style = 'display: flex; opacity: 0;';
        this.header.style = 'margin-bottom: 40px;';

        this._drawCard({ city, tel, address });
        this._changeTelNumber(tel);
    }

    _changeTelNumber = (tel) => {
        this.cta.href = `tel:${tel}`;
    }

    _drawCard = ({ city, tel, address }) => {
        if (window.innerWidth <= 670) {
            this.container.style = 'background-image: none';
        } else if (window.innerWidth <= 1100) {
            this.container.style = 'background-image: url(./img/contact_woman.png);';
        }

        setTimeout(() => {
            this.cityFrame.style = 'display: flex; opacity: 1;';
        }, 500);
        
        this.cityFrame.querySelector('#city-name').innerText = city;
        this.cityFrame.querySelector('#city-phone').innerText = tel;
        this.cityFrame.querySelector('#city-address').innerText = address;
    }
}

function getDescription() {
    console.log([
        '• При нажатии на кнопки:Gardens,Lawn,Planting происходит смена фокуса на услугах в разделе service +50',
        '• При выборе одной услуги (нажатии одной кнопки), остальные карточки услуг принимают эффект blur, выбранная услуга остается неизменной + 20',
        '• Пользователь может нажать одновременно две кнопки услуги, тогда эта кнопка тоже принимает стиль активной и карточки с именем услуги выходят из эффекта blur. При этом пользователь не может нажать одновременно все три кнопки услуг. При повторном нажатии на активную кнопку она деактивируется (становится неактивной) а привязанные к ней позиции возвращаются в исходное состояние (входит в состяние blur если есть еще активная кнопка или же перестають быть в блюре если это была единственная нажатая кнопка). +20',
        '• Анимации плавного перемещения кнопок в активное состояние и карточек услуг в эффект blur +10',
        '• Accordion в секции prices реализация 3-х выпадающих списков об услугах и ценах + 50',
        '• При нажатии на dropdown кнопку появляется описание тарифов цен в соответствии с макетом. Внутри реализована кнопка order, которая ведет на секцию contacts, при нажатии на нее Accordion все еще остается открытым. +25',
        '• Пользователь может самостоятельно закрыть содержимое нажав на кнопку dropup, но не может одновременно открыть все тарифы услуг, при открытии нового тарифа предыдущее автоматически закрывается. +25',
        '• В разделе contacts реализован select с выбором городов +25',
        '• В зависимости от выбора пользователя появляется блок с адресом и телефоном офиса в определенном городе +15',
        '• При нажатии на кнопку Call us реализован вызов по номеру, который соответствует выбранному городу +10',
    ].join('\n\n'));
};
