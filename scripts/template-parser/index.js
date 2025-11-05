import { getFile, getJSON, getMarkdown, getJSONSchema } from '/scripts/utils/import.js';

const DEFAULT_PROCESSOR = 'web-processor';


async function process(articleData) {

	console.log('Procesando articulo', articleData)

	// Procesa el artículo según sy tipo
	let artcileProcessor = articleData.processor || DEFAULT_PROCESSOR;
	let parser = await import(`/scripts/article-processors/${artcileProcessor}/index.js`);
	await parser.default(articleData);

	// Importa un template si templatePath esta definido
	//if(articleData.templatePath) {
		let template = await getMarkdown(articleData._templateURL);
		articleData.template = template;
	//}

	// Importa los datos
	let dataQuery = articleData.dataPaths || {};
	let collections = [];
	let data = {};

	for(let key in dataQuery) {
		let dataURL = dataQuery[key];
		collections.push((async function(){
			data[key] = await getJSON(dataURL)
		})());
	}

	await Promise.all(collections);
	articleData.data = data;

	// Si todavía no hay un template, hay un error
	if(!articleData.template) {
		throw new Error('The article has not a template.');
	}

	// Procesamos los builders
	let text = await resolveBuilds(articleData, articleData.template);

	return text;
}

async function resolveBuilds(articleData, template) {

	// Expresión regular para capturar el nombre de la función y el array JSON
	const regex = /::([a-zA-Z_\-]*)\[(.*?)\]::/g;

	const matches = [];
	let match;

	var str = template;
	while((match = regex.exec(str)) !== null) {
		matches.push({
			builderName: match[1],
			args: JSON.parse('[' + match[2] + ']')
		});
	}

	for(let inx = 0; inx < matches.length; inx++) {

		let caller = matches[inx];

		let builderName = caller.builderName.toLowerCase();
		let args = caller.args;
		let builder = await import(`/scripts/builders-processors/${builderName}/index.js`);

		// Reemplaza cada argumento que comienza con "$" por el valor de la propiedad
		for(let i = 0; i < args.length; i++) {
			let arg = args[i];
			if(typeof arg === "string" && arg.startsWith("$")) {
				let argPath = arg.replace("$", "");
				args[i] = getValueFromPath(articleData, argPath);
			}
		}

		// Ejecutamos el builder
		let result = await builder.default(articleData, ...args);
		str = str.replace(/::([a-zA-Z_\-]*)\[(.*?)\]::/, result);
	}

	function getValueFromPath(obj, path) {
		return path.split('.').reduce((acc, key) => acc && acc[key], obj);
	}

	articleData.parsedText = str;

	return str;

}

export { process }
