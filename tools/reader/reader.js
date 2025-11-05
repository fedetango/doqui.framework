import { getFile, getJSON, getMarkdown, getJSONSchema } from '/scripts/utils/import.js';
import { TabManager } from '/scripts/utils/slides/index.mjs';

import { process } from '/scripts/template-parser/index.js';

import { ColorModeButton } from './colormode.js';

import { importCSS } from '/scripts/utils/css.js';
importCSS('style.css', import.meta.url);
importCSS('pages.css', import.meta.url);
importCSS('colormode.css', import.meta.url);


// @TODO: Agregar rutas path dinámicas (opcionales)

// @TODO:
// Languages
// Version Var
// Biblioteca
// Searcher
// Nav
// - Ruta
// - Estilo

// Templates

// CSS Celular
// CSS Styles

// Modo Edición

import { marked } from './md.js';

const HAS_LIBRARY_ATTR = 'has-library';
const OPEN_LIBRARY_ATTR = 'library-open';

// @NOTA: Independientemente de la forma en la que se procesan los libros, cada artículo debe tener un path relativo asignado y se debe poder resolver un path absoluto a partir del path del libro

class BookReader extends HTMLElement {
    constructor(bookURL, bookType) {

        super();

		this.baseURL = bookURL;

        this.bookMenu = new BookMenu();
        this.appendChild(this.bookMenu);
        //this.bookMenu.on('change-item', function(){})

        this.readerArea = new ReaderArea();
        this.appendChild(this.readerArea);

		if(bookURL) {
			this.load(bookURL, bookType);
		}

		this.lastPages = {};

		this.bookMenu.open();
    }
	connectedCallback() {
		///this.openHomePage();
	}
    async load(bookURL, bookType="doqui-web") {

		this.baseURL = bookURL;

		let processor = await import(`/scripts/index-processors/${bookType}/index.js`);

		let index =  await processor.getBook(bookURL);

		// Asegura añadir el path del libro
		// @TODO: tal vez esto, debería resolver el dominio si se trata de un path absoluto
		index.bookURL = bookURL;

		this.index = processBook(index);
		console.log('Process Index', this.index);

		var doquiLibrary;
		if(index.libraryPath) {
			doquiLibrary = await processor.getLibrary(index.libraryPath);
			doquiLibrary.path = index.libraryPath;
		}

		// Abre el libro y la librería si esta presente
		this.openBook(index, doquiLibrary);

	}
    openBook(doquiBook, doquiLibrary) {
        this.bookMenu.set(doquiBook, doquiLibrary);
		this.openLastView();
    }
	openArticle(articleItem) {
		this.readerArea.open(articleItem);
		this.setLastPage(articleItem.fullPath);
	}
	openPath(articlePath) {
		console.log(window.pathsIndex, articlePath)
		let article = window.pathsIndex[articlePath];
		return this.openArticle(article);
	}

	openHomePage() {
		this.openPath(this.index.main);
	}

	// Open the last open page of open book
	openLastView() {
		let lastPage = this.getLastPage();
		console.log('Last Page:', lastPage)
		if(lastPage) {
			this.openPath(lastPage);
		}
		else {
			this.openHomePage();
		}
	}

	// Setea y obtiene la última página abierta para el libro abierto actual
	setLastPage(pagePath) {
		this.lastPages[this.baseURL] = pagePath;
	}
	getLastPage() {
		return this.lastPages[this.baseURL];
	}

	// @TODO: El doquiIndex podría ser una clase a parte.

	switchMenu() {
		this.bookMenu.switchMenu();
	}

	switchLibrary() {
		this.openLibrary = !this.openLibrary;
	}
	get openLibrary() {
		return this.hasAttribute(OPEN_LIBRARY_ATTR);
	}
	set openLibrary(val) {
		if(val) {
			this.setAttribute(HAS_LIBRARY_ATTR, true);
			this.setAttribute(OPEN_LIBRARY_ATTR, true);
		}
		else {
			this.removeAttribute(OPEN_LIBRARY_ATTR);
		}
	}

}
customElements.define('book-reader', BookReader);

function processBook(doquiBook) {

	let result = processIndex(doquiBook);

	if(!result.index.main) {
		result.index.main = result.index[0].fullPath;
	}

	return result;

	function processIndex(doquiItem) {

		let index = doquiItem.index;

		if(!doquiItem.pathArray) {
			doquiItem.pathArray = [{
				title: doquiItem.title,
				path: doquiItem.path,
				fullPath: '/'
			}]
		}

		if(!doquiItem._fullPath) {
			doquiItem._fullPath = '/';
		}

		let pathArray = doquiItem.pathArray;
		let parentFullPath = doquiItem._fullPath;

		for(let inx = 0; inx < index.length; inx++) {

			let childItem = index[inx];

			var pre = parentFullPath !== '/' ? parentFullPath + '/' : '/';

			// Path absoluto
			childItem._fullPath = pre + childItem.path;

			// URL que define la URL del artículo
			childItem._url = doquiBook.bookURL + childItem._fullPath;

			// Resuelve el templete usado para este artículo
			console.log('>', childItem.templatePath)
			childItem._templateURL = childItem.templatePath ? childItem.templatePath : childItem._url + '/article.md';
			console.log(childItem, childItem._templateURL)

			let newPath = pathArray.slice();
			newPath.push({
				title: childItem.title,
				path: childItem.path,
				fullPath: childItem._fullPath
			});
			childItem.pathArray = newPath;

			if(childItem.index) {
				processIndex(childItem);
			}

		}

		return doquiItem;

	}

}

class BookMenu extends HTMLElement {
    constructor() {
        super();

		// Titulo
        let top = document.createElement('div');
        top.className = 'book-menu-title';
		this.appendChild(top);

		// TopLeft
		let left = document.createElement('div');
		top.appendChild(left);

		// Titulo de libro
		let h1 = document.createElement('h1');
		left.appendChild(h1);
        this.titleElement = h1;

		// LibraryHead
		let libraryHead = document.createElement('div');
		this.libraryHead = libraryHead;
		libraryHead.className = 'library-head';
		left.appendChild(libraryHead);

		let libIcons = document.createElement('span');
		libraryHead.appendChild(libIcons)
		libIcons.addEventListener('click', function(){
			this.bookReader.switchLibrary();
		}.bind(this));

		let closeLibIcon = document.createElement('icon');
		closeLibIcon.className = 'close-lib-icon';
		closeLibIcon.textContent = 'arrow_back';
		libIcons.appendChild(closeLibIcon);

		let libIcon = document.createElement('icon');
		libIcon.textContent = 'collections_bookmark';
		libIcons.appendChild(libIcon);

		let openLibIcon = document.createElement('icon');
		openLibIcon.className = 'open-lib-icon';
		openLibIcon.textContent = 'arrow_forward';
		libIcons.appendChild(openLibIcon);

		let span = document.createElement('span');
		libraryHead.appendChild(span);

		libraryHead.setTitle = function(title) {
			span.textContent = title;
		}


		// Boton de Menu
		let b = document.createElement('button');
		b.className = 'switch-menu-button';
		top.appendChild(b);

		b.addEventListener('click', function(){
			this.switchMenu();
		}.bind(this))

		let i = document.createElement('icon');
		i.textContent = 'keyboard_arrow_left';
		b.appendChild(i);


		// Contenido
        let menuContent = document.createElement('div');
        menuContent.className = 'book-menu-content';
        this.menuContent = menuContent;
        this.appendChild(menuContent);

		// BookLibrary
		let libraryContent = document.createElement('div');
		libraryContent.className = 'library-menu-content';
		menuContent.appendChild(libraryContent);

		let lib = new BookLibrary();
		libraryContent.appendChild(lib);
		this.bookLibrary = lib;

		// Indice de libro
        let indexContent = document.createElement('div');
        indexContent.className = 'index-menu-content';
        this.indexContent = indexContent;
        menuContent.appendChild(indexContent);

    }
    set(doquiBook, doquiLibrary) {
        this.schema = doquiBook;
        this.titleElement.textContent = doquiBook.title;
        let mainItem = new BookItem(doquiBook, '');

		this.indexContent.innerHTML = "";
		this.indexContent.appendChild(mainItem.index);

		// Si hay una librería presente, se establece
		if(doquiLibrary) {

			// Si el path de la librería a abrir es el mismo que la librería abierta, se retorna
			if(doquiLibrary.path === this.libraryPath) {
				return;
			}

			this.libraryPath = doquiLibrary.path;
			this.bookReader.openLibrary = true;
			this.bookLibrary.set(doquiLibrary);


		}

    }

	close() {
		this.bookReader.setAttribute('menu-state', 'close');
	}
	open() {
		this.bookReader.setAttribute('menu-state', 'open');
	}
	switchMenu() {
		if(this.bookReader.getAttribute('menu-state') === 'close') {
			this.open();
		}
		else {
			this.close();
		}
	}

	get bookReader() {
		return this.closest('book-reader');
	}

	get isOverlay() {
		return window.getComputedStyle(this).position === 'absolute';
	}

}
customElements.define('book-menu', BookMenu);

class BookSelector extends HTMLElement {

	constructor() {

	}

}
customElements.define('book-selector', BookSelector);

class BookLibrary extends HTMLElement {
	constructor() {
		super();
	}
	async set(doquiLibrary) {

		this.innerHTML = "";

		let categories = doquiLibrary.index;

		// Repetir por categoría
		let ul = document.createElement('ul');
		this.appendChild(ul);

		for(let inx = 0; inx < categories.length; inx++) {

			let cat = categories[inx];

			let li = document.createElement('li');
			ul.appendChild(li);

			let itemContent = document.createElement('div');
			itemContent.className = 'item-content';
			li.appendChild(itemContent);

			let h4 = document.createElement('h4');
			h4.textContent = cat.title;
			itemContent.appendChild(h4);

			let books = cat.index;

			for(let bInx = 0; bInx < books.length; bInx++) {

				let book = books[bInx];

				let li = document.createElement('li');
				ul.appendChild(li);

				li.addEventListener('click', function(){

					let bookPath = book.path;
					console.log('Abrir', bookPath);
					this.bookReader.load(bookPath);

				}.bind(this));

				let itemContent = document.createElement('div');
				itemContent.className = 'item-content';
				li.appendChild(itemContent);

				if(book.icon) {
					let icon = document.createElement('icon');
					icon.textContent = book.icon;
					itemContent.appendChild(icon);
				}

				let span = document.createElement('span');
				span.textContent = book.title || 'Untitled';
				itemContent.appendChild(span);

			}

		}

	}

	get bookReader() {
		return this.closest('book-reader');
	}

}
customElements.define("book-library", BookLibrary)

class BookItem extends HTMLElement {
    constructor(doquiItem, basePath) {

        super();

        this.setAttribute('is', 'book-item');

		this.articleSchema = doquiItem;

		let itemContent = document.createElement('div');
		itemContent.className = 'item-content';
		this.appendChild(itemContent);

		if(doquiItem.icon) {
			let icon = document.createElement('icon');
			icon.textContent = doquiItem.icon;
			itemContent.appendChild(icon);
		}

        let label = document.createElement('span');
        label.textContent = doquiItem.title;
		this.label = label;
        itemContent.appendChild(label);

		// Calcula el id
		doquiItem.id ??= generateUUID();

		// Calcula el path
		doquiItem.path ??= '';

		// Calcula el path completo
		if(doquiItem.path) {
			doquiItem.fullPath = (basePath||'') + '/' + doquiItem.path;
		}

		window.pathsIndex ??= {};
		window.pathsIndex[doquiItem.fullPath] = doquiItem;

        if(doquiItem.index) {
			this.setAttribute('has-content', true);

            let index = document.createElement('ul');
            this.index = index;
            this.appendChild(index);

            let items = doquiItem.index;
            for(let inx = 0; inx < items.length; inx++) {

				// Añade indexTemplate al subindex si hay uno especificado.
				if(doquiItem.indexTemplate) {
					items[inx].template ??= doquiItem.indexTemplate;
				}

				let item = new BookItem(items[inx], doquiItem.fullPath);
				let li = document.createElement('li');
				li.appendChild(item);
                this.index.appendChild(li);
            }
        }

		this.label.addEventListener('click', function(){
			this.bookReader.openArticle(doquiItem);
			console.log(this.bookReader.bookMenu.isOverlay)
			if(this.bookReader.bookMenu.isOverlay) {
				this.bookReader.bookMenu.close();
			}
		}.bind(this));

    }
	get bookReader() {
		return this.closest('book-reader');
	}
}
customElements.define('book-item', BookItem);

class ReaderArea extends HTMLElement {
    constructor() {
        super();

		let readBar = new ReaderBar();
		this.appendChild(readBar);

        let tabManager = new TabManager();
        this.tabManager = tabManager;
        this.appendChild(tabManager);

    }
    async open(doquiItem) {
		let pagePath = doquiItem.fullPath;
		if(!pagePath) {
			console.error('The page have not a valid full path.')
			return;
		}
        if(!this.tabManager.hasTab(pagePath)) {
			let bp = new BookPage();
			this.tabManager.createTab(bp, doquiItem.fullPath);
			bp.load(doquiItem);
        }
        this.tabManager.openTab(pagePath);

		// Actualiza la barra
		let readerNav = this.querySelector('reader-nav');
		readerNav.update(doquiItem);
    }
    close() {}
    clear() {}

}
customElements.define('reader-area', ReaderArea);

class ReaderBar extends HTMLElement {

	constructor() {
		super();

		let barMenu = new ReaderMenuButton();
		this.appendChild(barMenu);

		let nav = new ReaderNav();
		this.appendChild(nav);

		let style = new ReaderStyle();
		this.appendChild(style);

	}

	update() {

	}

	get bookReader() {
		return this.closest('book-reader');
	}

}
customElements.define('reader-bar', ReaderBar);

class ReaderMenuButton extends HTMLElement {
	constructor() {
		super();
		let icon = document.createElement('icon');
		icon.textContent = 'menu';
		this.appendChild(icon);

		this.addEventListener('click', function(){
			this.bookReader.switchMenu();
		}.bind(this));

	}

	get bookReader() {
		return this.closest('book-reader');
	}
}
customElements.define('reader-menu-button', ReaderMenuButton);

class ReaderNav extends HTMLElement {

	constructor() {
		super();

		let pathContent = document.createElement('div');
		pathContent.className = 'path-content';
		this.pathContent = pathContent;

		this.appendChild(pathContent);

	}

	update(doquiItem) {

		this.pathContent.innerHTML = '';

		for(let inx = 0; inx < doquiItem.pathArray.length; inx++) {

			let p = doquiItem.pathArray[inx];

			let d = document.createElement('a');
			d.textContent = p.title;
			d.addEventListener('click', function(){
				this.bookReader.openPath(p.fullPath);
			}.bind(this));
			this.pathContent.appendChild(d);

			if(inx !== doquiItem.length) {

				let s = document.createElement('span');
				s.textContent = '>';
				this.pathContent.appendChild(s);

			}

		}

	}

	get bookReader() {
		return this.closest('book-reader');
	}

}
customElements.define('reader-nav', ReaderNav);

class ReaderStyle extends HTMLElement {

	constructor() {
		super();

		let colorButton = new ColorModeButton();
		this.appendChild(colorButton);

	}

}
customElements.define('reader-style', ReaderStyle);

class BookPage extends HTMLElement {
    constructor() {
        super();
        let content = new ContentPage();
        this.content = content;
		this.appendChild(content);
    }

	async load(schema) {

		this.schema = schema;
		let bookBase = this.bookReader.baseURL + schema.fullPath;
		console.log('Abrirendo página', bookBase);

		if(schema.link) {
			this.contentType = 'link';
			let htmlURL = bookBase + schema.link;
			console.log(schema);
			let iframe = document.createElement('iframe');
			iframe.src = htmlURL;
			this.content.addElement(iframe);
			return;
		}

		try {
			let parsedText = await process(schema);
			console.log('Getted text:', parsedText);
			let md = await marked.parse(parsedText);
			this.content.addHTML(md);
		}
		catch(e) {
			console.error(e);
		}

	}

    get bookReader() {
		let breader = this.closest('book-reader');
		if(!breader) {
			throw 'The page is not into a book-reader.'
		}
		return breader;
	}

	get contentType() {
		return this.getAttribute('content-type');
	}
	set contentType(val) {
		return this.setAttribute('content-type', val);
	}
}
customElements.define('book-page', BookPage);

class ContentPage extends HTMLElement {

	constructor() {
		super();
	}

	addHTML(html) {
		this.innerHTML = html;
	}

	addElement(element) {
		this.appendChild(element);
	}

}
customElements.define('content-page', ContentPage);

class SecureContainer extends HTMLElement {
	constructor() {
		super();
		this.checkScroll();
		this.addEventListener('scroll', this.checkScroll);
	}
	checkScroll() {
	  // Obtener el elemento
		let elem = this;

	  if (!elem) {
		console.error(`Elemento "${elemento}" no encontrado.`);
		return;
	  }

	  // Verificar scroll hacia la izquierda
	  if (elem.scrollLeft === 0) {
		elem.setAttribute('scroll-left', '1');
	  } else {
		elem.setAttribute('scroll-left', '2');
	  }

	  // Verificar scroll hacia la derecha
	  if (elem.scrollLeft + elem.clientWidth >= elem.scrollWidth) {
		elem.setAttribute('scroll-right', '1');
	  } else {
		elem.setAttribute('scroll-right', '2');
	  }
	}
}
customElements.define('secure-container', SecureContainer);

function generateUUID() {
  // Genera un número aleatorio de 4 dígitos
  function S4() {
    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
  }

  // Genera un UUID en formato "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"
  return (
    S4() +
    S4() +
    "-" +
    S4() +
    "-4" +
    S4().substr(0, 3) +
    "-" +
    S4().substr(0, 8) +
    "-" +
    S4() +
    S4() +
    S4()
  );
}

export { BookReader }
