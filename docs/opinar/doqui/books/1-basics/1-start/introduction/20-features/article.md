Diseño rápido
Diseño rápido
En OPINAR, la acciones más comunes para interactuar con los datos se encuentra definida. (Crear, modificar, eliminar, agrupar, descubrir, autorizar, etc.)
Esto ahorra tiempo de crear una nueva lógica interna para la interacción con la información.
Estructuras reutilizables
Las estructuras de una interfaz de OPINAR son reutilizables para diferentes fines.
Por ejemplo, cuando escribes un JSON Schema para una colección de datos, estas escribiendo en realidad una declaración para una api privada, una api pública (opcionalmente), un documento de validación y la documentación de la colección al mismo tiempo!
Declarativo
Las características y el comportamiento de una interfaz OPINAR se pueden definir (y leer) casi en su totalidad con esquemas declarativos. 
La ventaja de esto es que teniendo un framework o una librería simple de base te olvidas de escribir la mayor parte del código y puedes estructurar la aplicación de manera rápida e intuitiva basándote en  documentos simples con jerarquías modulares.

Interoperabilidad
Acciones intuitivas y respuestas predecibles
La mayoría de acciones comunes en OPINAR son genéricas y se encuentran predefinidas por lo cuál la interacción con los sistemas que la implementan son intuitivas y sus respuestas son predecibles.
Interoperabilidad automatizada
Las aplicaciones cliente que implementan OPINAR tienen la capacidad de operar con CUALQUIER servidor que también sea compatible con OPINAR de forma predeterminada sin necesidad de conocerse de antemano. Esta característica se traduce en integraciones muy sencillas y documentaciones fáciles de leer.
Descubrimiento automático
Las aplicaciones basadas en OPINAR se representan jerarquías y esquemas un URL principal. Desde esa URL pueden descubrirse todas las características necesarias para interactuar con los datos de forma automática. Esto incluye los mecanismos de autorización compatibles, las locaciones donde se pueden encontrar registros y otras capacidades. A su vez, cada locación manifiesta sus propias características autodescriptivas que permiten establecer cómo interactuar con los datos que domina, cuales son sus relaciones con otros datos y que respuestas esperar.
Abstracción
Uniformidad de registros
OPINAR propone una forma estandarizada de representar las interacciones con datos estructurados independientemente de cuál sea la tecnología de almacenamiento, de transporte o de programación empleadas.
Esta representación se puede utilizar para, por ejemplo, controlar y registrar las transacciones con un criterio unificado y de amplio entendimiento.
Portabilidad
OPINAR permite crear una capa de abstracción entre los mecanismos de comunicación y la gestión de datos de fondo, lo que te permite cambiar de tecnología o base de datos de manera modular y con baja dificultad.
Ecosistemas
Ecosistemas
OPINAR permite establecer esquemas JSON de uso global al fin de aplicarlos de manera genérica. Por ejemplo como un esquema para 'contactos' o para 'ubicaciones'. Esto permite establecer compatibilidad entre esquemas de distintas aplicaciones.
Extensible
Además de las acciones definidas por OPINAR, cada servidor es capaz de definir sus propios comandos con argumentos, técnicas de filtrado o extensiones. Cada una de estas capacidades puede ser identificada por URL para permitir que otros la utilicen y aumentar su compatibilidad.
Casos de uso
OPINAR es útil tanto para compartir datos con entidades externas así como para diseñar una API en un entorno cerrado de único propietario. 
Para interactuar con un servidor que implementa OPINAR no es necesario que el cliente también implemente este estándar en su totalidad, solo debe saber enviar y recibir las solicitudes,
Aunque pueda parecer que OPINAR es una interfaz de comunicación para base de datos, la realidad es que tiene múltiples usos y no debe darse por sentado ese enfoque de comportamiento.