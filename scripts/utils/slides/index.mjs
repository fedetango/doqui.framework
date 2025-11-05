import { EventHandler } from '/scripts/utils/events.js';
import { importCSS } from '/scripts/utils/css.js';

importCSS('style.css', import.meta.url);

// @TODO: Se agregara?
class TabButton extends HTMLElement {

	constructor() {
		super();
		this.addEventListener('click', function(){

		});
	}

	get managerId() {
		return this.getAttribute('manager-id');
	}
	set managerId(val) {
		return this.setAttribute('manager-id', val);
	}

	get tabId() {
		return this.getAttribute('tab-id');
	}
	set tabId(val) {
		return this.setAttribute('tab-id', val);
	}

}
customElements.define('tab-button', TabButton);

class TabManager extends HTMLElement {
    #events;
	constructor() {
        super();
		this.#events = EventHandler.implement(this);
    }
    openTab(tabX) {
		let lastTabID = this.getSelectTabID();
        this.closeTabs();
        let tab = this.getTab(tabX);
		let tabid = tab.tabID;
		if(!tab) { throw `Tab "${tabid}" not defined.` }
        tab.setAttribute('select', true);
		if(this.switcher) {
			this.switcher.selectButton(tabid);
		}
		this.#events.launch('changetab', tabid, lastTabID);
    }
    closeTabs() {
        let tabs = this.querySelectorAll('[tab]');
        for(let inx = 0; inx < tabs.length; inx++) {
            tabs[inx].removeAttribute('select');
        }
    }
    getTab(tabX) {
		// Si tabid es un número, se obtiene el id de la tab correspondiente
		if(typeof tabX === 'number') {
			return this.querySelectorAll('tab-slide')[tabX];
		}
		else {
			return this.querySelector(`[tab="${tabX}"]`);
		}
    }
    hasTab(tabid) {
        return Boolean(this.getTab(tabid))
    }
	getSelectTabID() {
		return this.querySelector('select')?.getAttribute('tab');
	}
	createTab(element, keyTab) {
		let slide = new TabSlide();
		slide.setAttribute('tab', keyTab);
		slide.appendChild(element, keyTab);
		this.appendChild(slide);
		return slide;
	}

	// switcher debería ser una propiedad privada configurable solo mediante la función
	assignSwitcher(switcher) {
		this.switcher = switcher;
	}
}
customElements.define('tab-manager', TabManager);

class TabSlide extends HTMLElement {
    constructor() {
        super();
    }
	get tabID() {
		return this.getAttribute('tab');
	}
	set tabID(val) {
		return this.setAttribute('tab', val)
	}
}
customElements.define('tab-slide', TabSlide);

class TabSwitcher extends HTMLElement {
    #link;
    constructor() {
        super();
		// @TODO: "link" debería ser nombrado "manager"
		if(this.hasAttribute('link')) {
			this.link = document.querySelector(this.getAttribute('link'));
		}
    }
	addButton(button, tab) {
		this.appendChild(button);
		button.setAttribute('tab', tab);
		this.updateButtons();
	}
    updateButtons() {
        let bts = this.querySelectorAll('[tab]');
        for(let inx = 0; inx < bts.length; inx++) {
            bts[inx].addEventListener('click', function(){
				if(!this.link) { throw 'Must declare a TabManager query in property "link".' }
                this.link.openTab(bts[inx].getAttribute('tab'));
            }.bind(this));
        }
    }
	selectButton(tabID) {
		let bts = this.querySelectorAll('[tab]');
		for(let inx = 0; inx < bts.length; inx++) {
			bts[inx].removeAttribute('select');
		}
		let bt = this.querySelector(`[tab="${tabID}"]`);
		bt.setAttribute('select', true);
	}

	// Link en realidad debería llamarse "manager"
    get link() {
        return this.#link;
    }
    set link(val) {
        this.#link = val;
		this.link.assignSwitcher(this);
		this.updateButtons();
    }
}
customElements.define('tab-switcher', TabSwitcher);

export { TabManager, TabSlide, TabSwitcher }
