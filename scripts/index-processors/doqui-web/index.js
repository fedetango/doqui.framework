import { getJSON } from '/scripts/utils/import.js';
const INDEX_JSON = 'index.json';

async function getBook(bookURL) {
	let path = bookURL + '/' + INDEX_JSON;
	let index = await getJSON(path, true);
	return index;
}

const getLibrary = getBook;

export { getBook, getLibrary }
