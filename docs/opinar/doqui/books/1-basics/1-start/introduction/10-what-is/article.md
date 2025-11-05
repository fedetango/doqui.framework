# ¿Qué es OPINAR?

**OIPINAR (Open Interface Architecture)** es una forma de crear, estructurar e interpretar APIs de manera estandarizada.

El principal objetivo de **OPINAR** es que TODA las aplicaciones que implementes su protocolo puedan comunicarse entre sí sin intervención humana (o la mínima indispensable como para autorizar acciones).

Además la naturaleza declarativa y autodescriptiva de **OPINAR** permite crear documentación técnica y entender las APIs muy rápidamente. 

Para lograr la interoperabilidad deseada, **OPINAR** define en los distintos documentos de esta librería los mecanismos y estructuras que deben respetarse.

**OPINAR** es un protocolo que puede aplicarse sobre diferentes capas de transporte como HTTP o TCP.

## Objetivos de opinar
Los principales objetivos de OPINAR son:
- Facilitar la creación de APIs
- Incentivar el diseño de interfaces intuitivas, de rápida comprensión y predecibles.
- Facilitar la interoperabilidad entre distintos sistemas.
- Registrar y representar las interacciones bajo un criterio normalizado para facilitar el análisis de las distintas operaciones que pueden suceder.
- Permitir la creación de interfaces autodescriptivas y reutilizar la información del sistema para generar documentación de forma automatizada.
- Aunque **OPINAR** puede ser utilizada como una excelente estrategia de diseño para una API abierta, nada impide que sea utilizada en la implementación de APIs internas.

Los datos en OPINAR
Las principales estructuras de OPINAR están representadas en JSON y esta especificación adopta sus tipos string, number, boolean, object, array y null.
OPINAR utiliza la especificación Schema JSON y el vocabulario JSONClass para definir esquemas de datos.

Protocolos de transporte
Algo importante para entender sobre OPINAR es que el protocolo en sí no determina un método de transporte de datos predeterminado. Es decir que OPINAR puede ser adaptado a protocolos de transporte como HTTP o TCP y esto se encuentra descripto en documentos llamados ADAPTACIONES. Más información en: Niveles de Diseño.