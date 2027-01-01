# VocabApp

## Proyecto Desarrollo Web Entorno Cliente

### Descripción

El objetivo de este proyecto es desarrollar, utilizando únicamente **HTML, CSS y JavaScript sin frameworks ni librerías** (JavaScript «vanilla»), una aplicación web llamada **VocabApp** que permita a cada usuario crear sus propias **tarjetas de vocabulario** (una palabra en otro idioma, su traducción, una categoría y un nivel de dificultad) y, en las partes opcionales, preparar **sesiones de repaso** con esas tarjetas y practicarlas con un temporizador.

### Datos

**Alumno:** Fco.Javier Vera Valenciano

**Curso:** 2ºDaw

Implementadas todas las partes del ejercicio, incluídas opcional 1 y opcional 2.

### Instrucciones
La aplicación usa módulos de JavaScript, así que no funciona abriendo index.html directamente: hay que servirla desde un servidor web.

1. Copiar el proyecto en un servidor web (por ejemplo, Apache) o publicarlo en GitHub Pages.
2. Abrir la dirección en Firefox.
3. En la pantalla de bienvenida, pulsar Ctrl + F10 o esperar 5 segundos.
4. Introducir su nombre de sesión. si no es válido se le indicará con un mensaje que sólo desaparecerá cuando el nombre sea válido. No distingue mayúsculasde minúsculas.
5. En el apartado tarjetas puedes añadir las tarjetas nuevas.
6. Al tener tarjetas guardadas podrás acceder al apartado de repaso.
7. En la pantalla de repaso puedes arrastrar las tarjetas del panel de disponibles al de seleccionadas y establecerel tiempo por tarjeta. (El tiempo se mantiene de sesiónen sesión)
8. Durante el test, introduzca la respuesta y pulse siguiente. en caso de querer finalizar, se contarán el resto de palabras como no contestadas.

### Cookies

- Las cookies se mantendrán durante 90 días en el navegador.
- El ejercicio nos reta a guardar los datos persistentes mediante cookies. Actualmente una cookie debe admitir 4096 bytes.
- Cada caracter que guardemos en la cookie utilizará una cantidad de ese espacio, esto nos limita la cantidad de información que podemos guardar en cada cookie.
- Al utilizar encodeURIComponent, hay caracteres que al codificarse pasan a ocupar mas espacio.

   #### Aproximación
   | Carácter | Queda como | Bytes |
   | --- | --- | --- |
   | caracter sin acento | igual | 1 |
   | Espacio, llave, comilla, dos puntos, coma | `%XX` | 3 |
   | ñ, á, ü, ß | `%XX%XX` | 6 |
   | Comillas escritas dentro de una palabra | `%5C%22` | 6 |
   | Chino, japonés, € | `%XX%XX%XX` | 9 |

- De nuestra cookie hay partes que tenemos claro lo que van a ocupar, como pueden ser los nombres de los atributos y sus valores:
   -  El tamaño mínimo que ocupa una palabra con su traducción son 117 bytes aproximadamente. A esta cantidad hay que sumarle lo que ocupe su palabra y su traducción.
   - El nombre del usuario más largo posible ocupa aproximadamente 15 caracteres. redondearemos su tamaño a 20 bytes.

- Para tener claro el peor de los escenarios, hemos acotado el tamaño máximo de nuestras palabras y traducciones a 30 caracteres y se han valorado al alza todos los valores.

| Caracteres |  Numero simbolos | ocupa |
| --- | --- | --- |
| 30 | 30 | 30 * 6 = 180 |
| 30 | 15 | 15 * 6 + 15 = 105 |
| 30 | 0 | 0 * 6 + 30 = 30 |

- Siendo realistas no hay muchas palabras de 30 caracteres y tampoco contienen letras acentudas o símbolos en todas ellas. Por ello, y para ir sobre seguro, estimaremos que siempre se introducirá la palabra más larga y que la mitad de sus caracteres ocupa 6 bytes.

- Por tanto:
   - Usaremos 4000 bytes de tamaño máximo (dejamos un margen de 96).
   - de los 4000 bytes reservaremos 20 para que quepa el nombre de usuario más largo.
   - Reservaremos para cada palabra: 105bytes. palabra + traduccion = 210 bytes
   - 3980 bytes / (210palabra + 117fijos) = 12.1 -> aproximadamente 12 palabras.
- Es por ello que nos aseguraremos de que en cada cookie haya un límite de 12 palabras. Lo cual nos asegura que puedan caber todas con total tranquilidad.

 #### Otras cookies
- Para guardar la sesión nos bastará con una cookie por usuario
- Para guardar las tarjetas de repaso, al almacenar únicamente los índices, caben suficientes en una única cookie para preocuparnos por ello. No obstante he establecido un límite de 100 que es más que razonable para el alcance del ejercicio. 
- Los usuarios los almacenaré todos en una cookie, para el alcance del proyecto deberían ser suficientes usuarios. 4000 bytes - 20 por nombre = 3980bytes.   cada usuario ocupa aproximadamente 106bytes
   - 3980 / 106 = 37 usuarios.

#### Test de tamaño de cookie

![Test de palabras](Images/PalabrasTestadas.png)
![Resultado del test](Images/Resultado.png)

Si las palabras cumplen con los requisitos estalecidos, se aproximan a los 4000 bytes. Por lo que el límite de 12 palabras por cookie es aceptable.