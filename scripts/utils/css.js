async function importCSSLink(ref, base) {
    //document.head.appendChild(document.createElement('style')).innerHTML = `@import url(${new URL(ref, import.meta.url)});`;
    let l = document.createElement('link');
    l.type = 'text/css';
    l.rel = 'stylesheet';
    l.href = new URL(ref, base);
    let eb = (document.head.querySelector('style')||document.head.lastChild);
    if(eb) { eb.before(l) }
    else { document.head.appendChild(l) }
}

window.CSSimports = [];


async function importCSS(ref, base, layer) {

	let url = new URL(ref, base);
	let urlStr = url.toString();

	if(CSSimports.includes(urlStr)) { return }
	CSSimports.push(urlStr);

	let layerStr = layer ? ' layer('+layer+')' : '';

	let css = document.createElement('style');

	css.innerHTML = `@import url("${urlStr}")${layerStr};`;

	let eb = (document.head.querySelector('style')||document.head.lastChild);
    if(eb) { eb.before(css) }
    else { document.head.appendChild(css) }

	// @TODO: Retornar solo si se importó la hoja

}

// @TODO: detectar errores de importación
function isStylesheetImported(url) {
	return new Promise(function(resolve, reject){
		var styleSheets = document.styleSheets;
  		for(let i = 0; i < styleSheets.length; i++) {
			let stylesheet = styleSheets[i];
			if (stylesheet.href && stylesheet.href.includes(url)) {
				return true;
			}
		}
	});
}

export { importCSS, importCSSLink }
