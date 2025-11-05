En OPINAR los flujos de comunicación son especificaciones que definen conceptos propiedades, endpoints y comandos ordenados con objetivos específicos. Cada flujo puede definir conceptos, estructuras estandarizadas, extensiones en otras estructuras y determinar nuevos endpoints y comandos.

En primer lugar se encuentra el flujo principal que indica como se interactúa por defecto con las locaciones:

- Flujo de Acción: Es el flujo básico y principal. Lo utiliza un cliente para solicitar que un servidor ejecute un comando determinado y devuelva su correspondiente respuesta.

Además OPINAR define estos flujos secundarios de comunicación:

Flujo de Aplicación: Define tipos de locaciones y acciones para interactuar con un conjunto de administradas bajo el mismo dominio que comparten características en común.
Flujo de Datos Estructurados: Endpoints y acciones definidos para interactuar con datos estructurados almacenados en un servidor.
Flujo de Ejecución: Endpoints y acciones definidos para ejecutar comandos en un servidor sobre recursos no estructurados.
Flujo de Ecosistemas: Conjunto de acciones, propiedades y elementos que permite a una aplicación descubrir endpoints en un servidor.
Flujo de Autorización: Es el flujo que tiene como propósito obtener credenciales de autorización. Los mecanismos de autorización que pueden ser empleados son definidos en las adaptaciones. El flujo de autorización se encuentra definido en flujo de autorización.
Flujo de Actualización: Este flujo es definido por la adaptación según la capa de transporte empleada y, a diferencia del flujo de acción, comprende mensajes que son enviados desde un servidor hacia un cliente para manifestar el cambio de estado que sufre un registro o un elemento de la aplicación. 