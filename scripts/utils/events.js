// @TODO: Añadir preferencias globales del manejador. Por ejemplo para permitir o no la declaración de eventos no definidos. Y si la llamada a un evento no definido da error.
class EventInterface {

	#releaseEvents; #launchRegistry;
    constructor(config) {
        config ??= {};
        this.__listeners = {};
		this.#releaseEvents = {};
		this.#launchRegistry = {};
		this.element = config.element;
		// Retro compatible
		this.launchEvent = this.launch;
		this.waitTo = this.when;
    };

	// Añade un controlador
	// Pensar en el nombre "__extendsEventHandler()"
    proxyEvent(eventHandler) {
        if(typeof this.proxies !== 'array') { this.proxies = [] }
        this.proxies.push(eventHandler);
    }

    // Control básico
    on(eventName, consume) {

        // Recorre proxies si existen
        // Los proxies sirven para delegar la ejecución de eventos a un manejador padre.
        if(this.proxies) {
            for(let inx = 0; inx < this.proxies.length; inx++) {
                console.log(eventName, this.proxies[inx]);
                this.proxies[inx].on(eventName, consume);
            }
        }

        if(typeof consume === "string") {
            var consumeStr = consume;
            consume = function() {
                try {eval(consumeStr)} catch(e) {console.error(e)};
            };
        }
        else if(typeof consume !== "function") {
            /*console.error("El segundo parámetro de on debe resolver una función.");
            return;*/
            return this.when(eventName);
        }
        this.__listeners[eventName] = this.__listeners[eventName] || [];
        let r = Math.random;
        consume._id = Symbol(`EventListenerID ${r()}${r()}${r()}${r()}`);
        this.__listeners[eventName].push(consume);

		// Si el evento se encuentra abierto, se lanza de inmediato
		if(this.#releaseEvents[eventName]) {
			this.launchEvent(eventName, this.#releaseEvents[eventName].args)
		}

        return consume._id;
    };
    when(eventName, validation, args, context) {
        var that = this;
        var p = new Promise(function(resolve, reject){
            var id = that.on(eventName, async function(args){
                if(validation) {
                    var r = await validation.apply(context, args);
                    if(!r) { return }
                }
                //@TODO: Entonces resolve no esta devolviendo los resultados de la operación?
                //resolve(true);
                // @TODO: Ver si esto funciona:
                resolve(Array.from(arguments));
                that.removeListener(eventName, id);
            });
        });
        return p;
    }

	// Experimental: Lo usamos cuando no se quiere emplear openEvent
	// @TODO: Otro nombre debe ser conveniente
	async waitOnce(eventName) {
		// Esta función añade un oyente que se lanza inmediatamente si otro evento del mismo tipo fue lanzado antes, sino queda a la espera del próximo
		if(this.#launchRegistry[eventName]) {
			return this.#launchRegistry[eventName].args;
		}
		return await this.when(eventName);
	}

	// Remueve un escuchador
	removeListener(eventName, id) {
        this.__listeners[eventName] = this.__listeners[eventName]
        .filter(function(e, i){
            return e._id != id;
        });
    };

	// Lanza un evento
	async launch(eventName) {
        //console.log(eventName);
        var eventGroup = this.__listeners[eventName];
		this.#launchRegistry[eventName] = {args: args}

		 var args = Array.from(arguments);
         args.shift();

        if(eventGroup) {
            for(var inx = 0; inx < eventGroup.length; inx++) {
                await eventGroup[inx].apply(this, args);
            }
        }

		// Lanzamiento de elementos
		if(this.element) {
			//console.log('on'+eventName.toLowerCase());
			let triggerevent = this.element.getAttribute('on'+eventName.toLowerCase());
			//console.log(triggerevent);
			if(triggerevent) {
				window[triggerevent](...args);
			}
		}
    };

	// Cuando un evento es "liberado", todas las próximas llamdas a ese evento se lanzan al instante. Útil para eventos que se ejecutan una sola vez.
	release(eventName) {
		var args = Array.from(arguments);
        args.shift();
		this.#releaseEvents[eventName] = {args: args};
		this.launch(eventName, ...args)
	}
	stopRelease(eventName) {
		delete this.#releaseEvents[eventName];
	}

	get releaseEvents() {
		return Object.assign({}, this.#releaseEvents);
	}

	static implement(ctx, config) {
		return implementEventInterface(ctx, config);
	}

}

function implementEventInterface(ctx, eventConfig) {
	eventConfig ??= {element: ctx};
    let handler = new EventInterface(eventConfig);

    ctx.on = handler.on.bind(handler);
	ctx.when = handler.when.bind(handler);

	// @TODO: Launch y remove Listener no deberían reservarse?
	ctx.launch = handler.launch.bind(handler);
	ctx.removeListener = handler.removeListener.bind(handler);

	// @TODO: Debería exponerse una función "__extendsEventHandler()" para las clases padre.

	// @TODO: Aqui mismo debería crearse una función que busque la función "__extendsEventHandler" y si existe, debería añadir un handler con la función.

	// Retro compatible
	ctx.launchEvent = handler.launchEvent.bind(handler);
    ctx.waitTo = handler.waitTo.bind(handler);
    return handler;
}

// Retro compatible
const EventHandler = EventInterface;

export { EventInterface, EventHandler, implementEventInterface }
