#aLas principales estructuras de OPINAR están representadas en JSON y esta especificación adopta sus tipos string, number, boolean, object, array y null para especificar los posibles formatos de la información.
Estructuras
En la documentación utilizamos estructuras de datos para definir los distintos elementos que intervienen en OPINAR con sus correspondientes propiedades y atributos.
A menudo estas estructuras obtienen la sintaxis de un object de JSON con una o varias propiedades definidas por pares de clave y valor. Cada propiedad puede ser de un tipo determinado y su presencia en las instancias puede ser imprescindible u opcional.
Para representar estas estructuras a menudo utilizamos tablas que establecen el nombre de la propiedad (clave), su nivel de requisito, su tipo y su descripción.

En estas tablas, la segunda columna describe el tipo de la clave vinculada. Los valores pueden ser cualquier tipo JSON primitivo con la sola designación de su nombre (string, number o boolean). En el caso de ser un objeto tipificado, a continuación se denominará la referencia a esa clase. Por ejemplo: object { DataSchema }. Si el valor es un array, el contenido de los ítems se encontrará dentro de llaves, por ejemplo: array [ {Collection} ].
También es posible encontrar dentro de la segunda columna el valor asterisco (*) que representa cualquier tipo de dato. Por lo general en estas ocasiones, el tipo final de la propiedad es determinado por la especificación de condiciones externas.
JSON Schema y JSONClass
OPINAR utiliza la especificación Schema JSON de base y el vocabulario JSONClass para definir esquemas de datos.
Documentos genéricos
Los documentos genéricos son documentos publicados que no se encuentran supeditados a ninguna interfaz en particular y permiten describir características estructurales de manera estandarizada. 
Estos documentos deben encontrarse de manera pública sin restricciones.
Por ejemplo, este documento es un documento genérico