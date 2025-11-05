En el nivel conceptual se encuentran los flujos, que son protocolos que determinan endpoints y comportamientos esperados de la arquitectura.

Nivel operacional
Operaciones estandarizadas
El nivel de operaciones estandarizadas especifica una serie de acciones y comandos mínimos que deben ser reconocidos por los servidores que implementen OPINAR. Sin embargo, que las acciones sean "reconocidas" no significa que deban ser necesariamente soportadas o ejecutadas, mientras que, de estar presentes, acaten lo determinado en las especificaciones.
Por ejemplo, las acciones READ, CREATE, UPDATE, DELETE, entre otras se encuentran definidas en este nivel. 
Operaciones personalizadas
Por su parte, cada servidor es capaz de crear sus propias acciones y mecanismos mientras que no interfieran con lo establecido en el nivel de operaciones estándar.
Las acciones y capacidades definidas de forma personalizada deben utilizar las herramientas mencionadas en el nivel conceptual para este fin y seguir las convenciones dispuestas en esa sección.
Las posibles acciones, mecanismos y características que puedan ser soportadas por un servidor con OPINAR, reciben la denominación técnica de "capacidades".

Nivel de adaptación
En el nivel de adaptación se detalla la manera en que son aplicados los conceptos del estándar OPINAR cuando se emplea un protocolo de transporte de datos y/o un mecanismo de autorización determinados.
Las adaptaciones son documentos independientes que definen cómo debe ser implementada la fase de comunicación cuando se utiliza un determinado canal de transporte y como pueden se pueden ejecutar mecanismos de autorización para obtener credenciales que permitan la interacción. Al momento de escribir esta especificación existen adaptaciones oficiales para HTTP con oAuth y para TCP, pero no se descarta que puedan crearse nuevas adaptaciones ni se impide que terceros creen sus propias soluciones.
Las adaptaciones deben ser lo suficientemente específicas como para evitar ambigüedades, aumentar la compatibilidad y permitir la interoperabilidad automática que se busca desde las bases de OPINAR. 
Una adaptación debe presentar principalmente tres adaptaciones:
Adaptación de los flujos de comunicación (protocolos de interacción)
Adaptación del esquema y formato de datos.
Adaptación de los mecanismos de autorización.
Por ejemplo, una representación oficial de una solicitud de acción OPINAR puede verse así:
{
   "command": "UPDATE",
   "location": "https://domain.com/market/articles",
   "arguments": {
      "filter": {
         "_id": "milk1"
      },
      "set": {
         "stock": 20,
      }
   }
}
Al aplicar la adaptación HTTP, los datos de esta misma solicitud se reestructuran en un mensaje HTTP de la siguiente forma:
UPDATE /market/articles HTTP/1.1
Host: domain.com
Connection: Keep-Alive
Content-Type: application/json

{
   "filter": {
      "_id": "milk1"
   },
   "set": {
      "stock": 20,
   }
}
Como se puede observar, todos los datos que componen una solicitud de acción pueden ser deducidos y dilucidados a partir de la información disponible en la solicitud HTTP. La manera correcta de hacerlo se encuentra escrita en el documento de adaptación. Lo importantes es que la adaptación especifique de qué manera poder realizar esta transformación de forma inequívoca, con el formato correcto y sin ambigüedades.
Representación oficial es la denominación técnica que recibe una estructura de datos en el formato descripto en el nivel conceptual y de operaciones y antes de ser transformado por una adaptación. 
En otras palabras, una representación oficial es la representación de una acción o esquema del sistema OPINAR independiente de los protocolos de transporte.
Instancia de implementación
La instancia de implementación comprende los actos, técnicas y mecanismos empleados por el servidor para implementar y ofrecer acceso a sus datos mediante la especificación OPINAR.
La identificación de esta instancia se hace principalmente para diferenciar la etapa de implementación de las demás con fines de documentación o depuración.
Instancia de Ejecución
La instancia de ejecución se ejerce cuando se hace práctica y efectiva cualquier interacción o intercambio de mensajes definidos en  los flujos de comunicación establecidos en la especificación.
Esta identificación se hace con la finalidad de poder diferenciar la instancia de las demás durante la documentación o actos de depuración.