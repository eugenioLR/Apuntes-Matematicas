## Principios básicos de recuento
Las técnicas de recuento permiten calcular $|A|$ y $|\Omega|$ para aplicar la regla de Laplace sin enumerar los elementos uno a uno.

> **Relacionado:** Regla de Laplace en [[1. Modelo discreto de la probabilidad]]. Cardinalidad de conjuntos finitos en [[3.4 Cardinalidad]].

### Regla de la suma
Si una tarea puede realizarse de una de $k$ formas excluyentes, y la forma $i$-ésima admite $n_i$ maneras, el total es $n_1 + \cdots + n_k$. En términos de conjuntos, si $A_1, \cdots, A_k$ son disjuntos dos a dos:
$$\left|\bigcup_{i=1}^k A_i\right| = \sum_{i=1}^k |A_i|$$
Si no son disjuntos, se usa el **principio de inclusión-exclusión** (análogo a la fórmula para $P$).

### Regla del producto
Si una tarea se realiza en $k$ etapas sucesivas, y la etapa $i$-ésima admite $n_i$ maneras (independientemente de lo elegido en las anteriores), el total es $n_1 \cdot n_2 \cdots n_k$. En términos de conjuntos:
$$|A_1 \times A_2 \times \cdots \times A_k| = \prod_{i=1}^k |A_i|$$

> **Relacionado:** Producto cartesiano y $n$-tuplas en [[2.3 Producto Cartesiano y Relaciones]].

> [!info] Clave
> Para clasificar un problema de recuento hay que preguntarse: **¿importa el orden?** y **¿se pueden repetir elementos?**

## Variaciones y permutaciones
Seleccionamos $k$ elementos de un conjunto de $n$ elementos **importando el orden**, es decir, contamos $k$-tuplas $(a_1, \cdots, a_k)$.

### Variaciones sin repetición
Número de $k$-tuplas con elementos distintos ($k \le n$), o equivalentemente, de aplicaciones inyectivas $\lbrace1, \cdots, k\rbrace \to \lbrace1, \cdots, n\rbrace$:
$$V_{n,k} = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$$

### Variaciones con repetición
Número de $k$-tuplas sin restricción, o equivalentemente, de aplicaciones $\lbrace1, \cdots, k\rbrace \to \lbrace1, \cdots, n\rbrace$:
$$VR_{n,k} = n^k$$

### Permutaciones sin repetición
Caso $k = n$ de las variaciones sin repetición: número de ordenaciones de $n$ elementos distintos, o de biyecciones de un conjunto de $n$ elementos en sí mismo:
$$P_n = V_{n,n} = n!$$
con el convenio $0! = 1$.

> **Relacionado:** Aplicaciones inyectivas y biyectivas en [[3.3 Aplicaciones]] y su recuento en [[3.4 Cardinalidad]].

### Permutaciones con repetición
Número de ordenaciones de $n$ objetos en los que hay $k$ tipos, con $n_i$ objetos indistinguibles del tipo $i$ ($n_1 + \cdots + n_k = n$):
$$PR_n^{n_1, \cdots, n_k} = \frac{n!}{n_1! \thinspace n_2! \cdots n_k!}$$
Se divide $n!$ entre las $n_i!$ reordenaciones internas de cada tipo, que producen la misma secuencia.

## Combinaciones
Seleccionamos $k$ elementos de un conjunto de $n$ elementos **sin importar el orden**.

### Combinaciones sin repetición
Número de subconjuntos de $k$ elementos ($k \le n$) de un conjunto de $n$ elementos. Cada subconjunto corresponde a $k!$ variaciones, luego:
$$C_{n,k} = \binom{n}{k} = \frac{V_{n,k}}{k!} = \frac{n!}{k!\thinspace(n-k)!}$$
llamado el **coeficiente binomial**. Por convenio, $\binom{n}{k} = 0$ si $k > n$ o $k < 0$.

### Combinaciones con repetición
Número de multiconjuntos de tamaño $k$ con elementos de un conjunto de $n$ elementos, o equivalentemente, de soluciones enteras de $x_1 + \cdots + x_n = k$ con $x_i \ge 0$:
$$CR_{n,k} = \binom{n+k-1}{k}$$

**Justificación (estrellas y barras):**
Cada multiconjunto se codifica como una secuencia de $k$ estrellas y $n-1$ barras, donde $x_i$ es el número de estrellas entre la barra $i-1$ y la barra $i$. Elegir la secuencia es elegir las $k$ posiciones de las estrellas entre $n+k-1$.

> [!warning] Cuidado
> En $CR_{n,k}$ puede ser $k > n$. Si se exige $x_i \ge 1$, el número de soluciones es $\binom{k-1}{n-1}$ (basta restar $1$ a cada $x_i$).

### Resumen
| | Sin repetición | Con repetición |
|---|---|---|
| **Importa el orden** | $V_{n,k} = \frac{n!}{(n-k)!}$ | $VR_{n,k} = n^k$ |
| **No importa el orden** | $C_{n,k} = \binom{n}{k}$ | $CR_{n,k} = \binom{n+k-1}{k}$ |

## Propiedades de los coeficientes binomiales
Para $n, k \in \mathbb{N} \cup \lbrace0\rbrace$:
- **Simetría:** Elegir los $k$ que entran equivale a elegir los $n-k$ que quedan fuera:
$$\binom{n}{k} = \binom{n}{n-k}$$
- **Casos triviales:** $\binom{n}{0} = \binom{n}{n} = 1$ y $\binom{n}{1} = n$.
- **Fórmula de Pascal:** Fijado un elemento $a$, los subconjuntos de tamaño $k$ o bien contienen a $a$ o bien no:
$$\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$$
  Genera el **triángulo de Pascal** y permite demostrar muchas identidades por inducción sobre $n$.
- **Absorción:** Para $k \ge 1$:
$$k\binom{n}{k} = n\binom{n-1}{k-1}$$
- **Suma de una fila:** Contando $\mathcal{P}(\Omega)$ por tamaños, con $|\Omega| = n$:
$$\sum_{k=0}^n \binom{n}{k} = 2^n$$
- **Suma alternada:** Para $n \ge 1$, hay tantos subconjuntos de tamaño par como impar:
$$\sum_{k=0}^n (-1)^k \binom{n}{k} = 0$$
- **Identidad de Vandermonde:** Eligiendo $k$ elementos de la unión disjunta de un conjunto de $m$ y otro de $n$:
$$\binom{m+n}{k} = \sum_{j=0}^k \binom{m}{j}\binom{n}{k-j}$$
  En particular, $\sum_{j=0}^n \binom{n}{j}^2 = \binom{2n}{n}$.
- **Suma por columna (hockey-stick):**
$$\sum_{j=k}^n \binom{j}{k} = \binom{n+1}{k+1}$$

> **Relacionado:** Conjunto potencia en [[2.2 Introducción a la Lógica de Primer Orden]] y principio de inducción en [[5.1 Números Naturales]].

### Binomio de Newton
Para $x, y$ en un anillo conmutativo y $n \in \mathbb{N}$:
$$(x+y)^n = \sum_{k=0}^n \binom{n}{k} x^k y^{n-k}$$
Al desarrollar el producto de $n$ factores $(x+y)$, el monomio $x^k y^{n-k}$ aparece tantas veces como formas de elegir los $k$ factores que aportan $x$. Con $x = y = 1$ y con $x = -1, y = 1$ se obtienen las dos sumas anteriores.

> **Relacionado:** Anillos conmutativos en [[4.2 Anillos y Cuerpos]].

## Coeficientes multinomiales
Generalizan el coeficiente binomial al reparto de $n$ elementos distintos en $k$ grupos etiquetados de tamaños $n_1, \cdots, n_k$ con $n_1 + \cdots + n_k = n$:
$$\binom{n}{n_1, n_2, \cdots, n_k} = \frac{n!}{n_1! \thinspace n_2! \cdots n_k!} = \binom{n}{n_1}\binom{n-n_1}{n_2}\cdots\binom{n_k}{n_k}$$
La última igualdad corresponde a elegir sucesivamente cada grupo (regla del producto). Coincide con $PR_n^{n_1, \cdots, n_k}$: asignar a cada posición la etiqueta de su grupo es ordenar una palabra con $n_i$ letras iguales a $i$. Para $k = 2$, $\binom{n}{m, n-m} = \binom{n}{m}$.

### Teorema multinomial
Para $x_1, \cdots, x_k$ en un anillo conmutativo:
$$(x_1 + \cdots + x_k)^n = \sum_{n_1 + \cdots + n_k = n} \binom{n}{n_1, \cdots, n_k} x_1^{n_1} \cdots x_k^{n_k}$$
donde la suma recorre las $\binom{n+k-1}{k-1}$ soluciones con $n_i \ge 0$. Con $x_i = 1$ se obtiene $\sum \binom{n}{n_1, \cdots, n_k} = k^n$.

> [!warning] Cuidado
> Si los grupos **no** están etiquetados (por ejemplo, repartir $2n$ personas en $n$ parejas), hay que dividir además entre las permutaciones de los grupos del mismo tamaño: $\frac{(2n)!}{2^n \thinspace n!}$.
