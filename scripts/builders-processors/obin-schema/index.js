export default async function(articleData, schema) {

	var str = analizeSchemas(schema)

	return str;

}

function analizeSchemas(schema, schemaKey) {

	let parts = [];

	if(schemaKey) {
		parts.push(`### <code>${schemaKey}</code>`);
	}

	parts.push(schema.title ? `# ${schema.title}` : '');

	parts.push(schema.description);

	if(schema.$id) {
		parts.push(`<code> ${schema.$id} </code>`);
	}

	parts.push(generateMarkdownTableFromSchema(schema));

	parts.push(`<code> *additionalProperties: **${schema.additionalProperties}*** </code>`);

	let defs = schema.definitions || {};
	console.log(defs);
	for(let schemaKey in defs) {
		parts.push('<br> <br> <br>');
		parts = parts.concat(analizeSchemas(defs[schemaKey], schemaKey));
	}

	return parts.join('\n\n');

}


function generateMarkdownTableFromSchema(schema) {

	// Verificar si el objeto schema es válido
	if (!schema || typeof schema !== 'object') {
		throw new Error('Invalid JSON schema object');
	}

	// Crear la cabecera de la tabla en Markdown
	let markdownTable = '| Key | Format | Description |\n';
	markdownTable += '| ----- | ---- | ----------- |\n';

	// Crea las filas para el esquema del objeto principal
	const parents = [];
	writeObject(schema);

	// Recorrer las propiedades del schema
	function writeObject(objSchema) {

		for (var key in objSchema.properties) {

			var prop = objSchema.properties[key];

			/* EXTENSIVE MODE */

			// Título
			var title = prop.title || '';

			// Key
			var par = '';
			if(parents.length) {
				par = '<small><b>`' +  ''.repeat(parents.length) + parents.join(".") + '`' + '</b></small> ';
			}
			var todown = prop.type === 'object' ? '↴' : '';
			var toleft = parents.length ? '↳' : '';
			//'↳'.repeat(parents.length)
			var keyfd = par + '<span>' + toleft + '`' + key + '`' + todown + '</span>';

			// Required
			if (objSchema.required) {
				if (objSchema.required.includes(key)) {
					//keyfd += ' <t>R</t>';
				}
			}

			// Type
			var type = prop.type ? '`' + prop.type + '`' : '';

			// Format
			let rules = [];

			// MinLength / MaxLength
			if (prop.minLength) {
				let min = prop.minLength ? prop.minLength : "N/A";
				rules.push(`**Length Min**: ${min}`);
			}
			if(prop.maxLength) {
				let max = prop.maxLength ? prop.maxLength : "N/A";
				rules.push(`**Length Max**: ${max}`);
			}

			// Pattern
			if (prop.pattern) {
				rules.push(`**Pattern:** ${prop.pattern}`);
			}

			// Minimum / Maximum
			if(prop.minimum) {
				let min = prop.minimum ? prop.minimum : "N/A";
				rules.push(`**Value Min:** ${min}`);
			}
			if(prop.maximum) {
				let max = prop.maximum ? prop.maximum : "N/A";
				rules.push(`**Value Max:** ${max}`);
			}

			// Exclusive Minimum / Maximum
			if(prop.exclusiveMinimum) {
				let min = prop.exclusiveMinimum ? prop.exclusiveMinimum : "N/A";
				rules.push(`**Exc. Value Min:** ${min}`);
			}
			if(prop.exclusiveMaximum) {
				let max = prop.exclusiveMaximum ? prop.exclusiveMaximum : "N/A";
				rules.push(`**Exc. Value Max:** ${max}`);
			}


			// MultipleOf
			if (prop.multipleOf) {
				rules.push(`**Multiple Of:** ${prop.multipleOf}`);
			}

			// MaxItems / MinItems
			if (prop.maxItems || prop.minItems) {
				let min = prop.minItems ? prop.minItems : "N/A";
				rules.push(`**Items Min:** ${min}`);
			}
			if(prop.maxItems) {
				let max = prop.maxItems ? prop.maxItems : "N/A";
				rules.push(`**Items Max:** ${max}`);
			}

			// UniqueItems
			if (prop.uniqueItems) {
				rules.push(`**Unique Items:** ${prop.uniqueItems}`);
			}

			// MaxProperties / MinProperties
			if(prop.minProperties) {
				let min = prop.minProperties ? prop.minProperties : "N/A";
				rules.push(`**Properties Min:** ${min}`);
			}
			if(prop.maxProperties) {
				let max = prop.maxProperties ? prop.maxProperties : "N/A";
				rules.push(`**Properties Max: ${max}**`);
			}

			// Required
			/*
			if (prop.required) {
				rules.push(`Required: ${prop.required.join(', ')}`);
			}
			*/

			// Enum
			if (prop.enum) {
				rules.push(`**Enum:** ${prop.enum.join(', ')}`);
			}

			// Const
			if (prop.const) {
				rules.push(`**Const:** ${prop.const}`);
			}

			// Format
			if (prop.format) {
				rules.push(`**Format:** ${prop.format}`);
			}

			// PropertyNames
			if (prop.propertyNames) {
				rules.push(`Property Names: ${JSON.stringify(prop.propertyNames)}`);
			}

			// Contains
			if (prop.contains) {
				rules.push(`Contains: ${JSON.stringify(prop.contains)}`);
			}

			/*
			// Dependencies
			if (prop.dependencies) {
				rules.push(`Dependencies: ${JSON.stringify(prop.dependencies)}`);
			}

			// Property dependencies and schema dependencies
			if (prop.propertyDependencies) {
				rules.push(`Property Dependencies: ${JSON.stringify(prop.propertyDependencies)}`);
			}
			if (prop.schemaDependencies) {
				rules.push(`Schema Dependencies: ${JSON.stringify(prop.schemaDependencies)}`);
			}
			*/

			var conditions = `<div class="json-conditions"><div>${rules.join("</div><div>")}</div></div>`;
			var format = type +  conditions;

			// Description
			const description =  `**${title}** ` + prop.description;

			/* COMPACT MODE */

			// Generar la fila de la tabla en Markdown
			markdownTable += `| <tc> ${keyfd} </tc> | <tc class="field-type"> ${format} </tc> | <tc> ${description} </tc> |\n`;

			if (prop.type === 'object') {
				parents.push(key);
				writeObject(prop);
				parents.pop();
			}

		}

	}

	return markdownTable;
}
