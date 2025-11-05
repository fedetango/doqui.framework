const COLOR_MODE_ATTR = 'color-mode';
const LIGTH_MODE = 'light';
const DARK_MODE = 'dark';
const AUTO_MODE = 'auto';
const VALID_COLOR_MODES = [LIGTH_MODE, DARK_MODE, AUTO_MODE];

// Devuelve la preferencia establecida para el color actual incluido el valor "auto"
function getModeColorSeted() {
	let attrValue = document.body.getAttribute(COLOR_MODE_ATTR);
	if(!VALID_COLOR_MODES.includes(attrValue) || !attrValue) {
		return 'auto';
	}
	return attrValue;
}

// Devuelve el modo de color activo. Si el modo es automático, devuelve la preferencia de color activa por el usuario
function getActiveColorMode() {
	let actualMode = getModeColorSeted();
	if(actualMode === AUTO_MODE) {
		return getColorPreference();
	}
	else {
		return actualMode;
	}
}

function setColorMode(val) {
	if(!VALID_COLOR_MODES.includes(val)) {
		throw new Error(`The color mode "${val}" is not valid.`)
	}
	document.body.setAttribute(COLOR_MODE_ATTR, val);
}

function getColorPreference() {
	// Detectar si el usuario tiene el modo oscuro activado
	if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
		return DARK_MODE
	}
	else {
		return LIGTH_MODE
	}
}

function switchColorMode() {

	let activeMode = getActiveColorMode();

	if(activeMode === LIGTH_MODE) {
		setColorMode(DARK_MODE);
	}
	else {
		setColorMode(LIGTH_MODE);
	}

}

window.getModeColorSeted = getModeColorSeted;
window.getActiveColorMode = getActiveColorMode;
window.setColorMode = setColorMode;
window.getColorPreference = getColorPreference;
window.switchColorMode = switchColorMode;

// También puedes escuchar cambios en la preferencia del usuario
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if(e.matches) {
	  // Usuario cambió a modo oscuro
  } else {
    // Usuario cambió a modo claro
  }
});

class ColorModeButton extends HTMLElement {

	constructor() {
		super();
		let darkMode = document.createElement('icon');
		darkMode.textContent = 'contrast';
		darkMode.addEventListener('click', function(){
			switchColorMode();
		});
		this.appendChild(darkMode);

	}

}
customElements.define("color-button", ColorModeButton)

export { ColorModeButton, getModeColorSeted, getActiveColorMode, setColorMode, getColorPreference, switchColorMode }
