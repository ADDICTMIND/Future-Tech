class Header {
    selectors = {
        root: '[data-js-header]', //root:-свойства объекта '[data-js-header]'-строки
        overlay: '[data-js-header-overlay]', //overlay:-свойства объекта '[data-js-header-overlay]'-строки
        burgerButton: '[data-js-header-burger-button]' //burgerButton:-свойства объекта '[data-js-header-burger-button]'-строки
    }

    stateClasses = {
        isActive: 'is-active',
        isLock: 'is-lock',
    }

    constructor() {
        this.rootElemet = document.querySelector(this.selectors.root)
        this.overlayElement = this.rootElemet.querySelector(this.selectors.overlay)
        this.burgerButtonElement = this.rootElemet.querySelector(this.selectors.burgerButton)
        this.bindEvents()
    }

    onBurgerButtonClick = () => {
        this.burgerButtonElement.classList.toggle(this.stateClasses.isActive)
        this.overlayElement.classList.toggle(this.stateClasses.isActive)
        document.documentElement.classList.toggle(this.stateClasses.isLock)
    }

    bindEvents() {
        this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick)
    }
}

export default Header