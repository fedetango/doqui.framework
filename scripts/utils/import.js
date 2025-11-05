async function getJSON(url) {
	let file = await getFile(url);
	var obj = JSON.parse(file);
	return obj;
}

async function getJSONSchema(url, resRefs) {
	let obj = await getJSON(url);
	if (resRefs) {
		obj = await resolveRefs(obj)
	}
	return obj;
}

async function getHTML(url) {
	let file = await getFile(url);
	return file;
}

async function getMarkdown(url) {
	let file = await getFile(url);
	return file;
	return marked.parse(file);
}

function getFile(url) {
	return new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open("GET", url, true);
		xhr.setRequestHeader("Content-Type", "application/json");
		xhr.onload = function () {
			if (xhr.status === 200) {
				resolve(xhr.responseText);
			} else {
				reject("La solicitud HTTP no fue exitosa. Código de estado: " + xhr.status);
			}
		};
		xhr.onerror = function () {
			reject("Ocurrió un error durante la solicitud HTTP.");
		};
		xhr.send();
	});
}

async function resolveRefs(schema) {
	const refs = new Map();
	const queue = [{
		schema,
		path: []
	}];
	const visited = new Set();

	async function getRefSchema(ref) {
		if (ref.startsWith('#')) {
			return refs.get(ref.substring(1));
		} else if (ref.startsWith('http://') || ref.startsWith('https://')) {
			const externalSchema = await getJSON(ref);
			refs.set(ref, externalSchema);
			return externalSchema;
		} else {
			throw new Error(`Unsupported ref format: ${ref}`);
		}
	}

	while (queue.length > 0) {
		const {
			schema: currentSchema,
			path
		} = queue.shift();
		visited.add(path.join('/'));

		for (const key in currentSchema) {
			if (key === '$ref' && typeof currentSchema[key] === 'string') {
				const ref = currentSchema[key];
				let refSchema;
				try {
					refSchema = await getRefSchema(ref);
				} catch (e) {
					console.error(`Error fetching schema for ref ${ref}:`, e);
					continue;
				}

				if (refSchema) {
					if (visited.has(ref)) {
						// Circular reference detected, leave the $ref unresolved
						continue;
					}

					const resolvedSchema = JSON.parse(JSON.stringify(refSchema));
					resolvedSchema.$ref = ref;
					queue.push({
						schema: resolvedSchema,
						path: [...path, '$ref']
					});
					currentSchema[key] = resolvedSchema;
				}
			} else if (typeof currentSchema[key] === 'object' && currentSchema[key] !== null) {
				queue.push({
					schema: currentSchema[key],
					path: [...path, key]
				});
			}
		}
	}

	return schema;
}

export { getHTML, getMarkdown, getJSON, getJSONSchema, getFile }
