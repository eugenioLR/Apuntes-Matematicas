## Notación y herramientas
Una **distribución** es un modelo de $P\{X = k\}$ que aparece una y otra vez. Escribimos $X \sim \mathcal{D}$ para indicar que $X$ tiene distribución $\mathcal{D}$, y llamamos **función de masa** a $p_k = P\{X = k\}$.

> **Relacionado:** Variables aleatorias, distribución y esperanza en [[4. Variables aleatorias y esperanza]]. Los recuentos usados aquí están en [[A. Combinatoria]].

> [!info] Clave
> Para calcular esperanzas, lo más eficaz suele ser descomponer $X$ como suma de indicatrices $X = \sum_i I_{A_i}$ y aplicar linealidad: $\mathbb{E}[X] = \sum_i P(A_i)$, **aunque los $A_i$ no sean independientes**.

## Uniforme discreta
**Modela:** Un valor elegido al azar entre $n$ valores igualmente probables (un dado, una carta). Es la regla de Laplace vista como variable aleatoria.

$X \sim \mathcal{U}\{1, \cdots, n\}$:
$$ P\{X = k\} = \frac{1}{n} \quad k = 1, \cdots, n $$
$$ \mathbb{E}[X] = \frac{n+1}{2} \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12} $$

## Bernoulli
**Modela:** Un único experimento con dos resultados, **éxito** (valor $1$) con probabilidad $p$ y **fracaso** (valor $0$) con probabilidad $q = 1 - p$. Toda indicatriz $I_A$ es Bernoulli con $p = P(A)$.

$X \sim \operatorname{Ber}(p)$:
$$ P\{X = 1\} = p \qquad P\{X = 0\} = 1 - p $$
$$ \mathbb{E}[X] = p \qquad \operatorname{Var}(X) = p(1-p) $$
(Como $X^2 = X$, se tiene $\mathbb{E}[X^2] = p$.)

## Binomial
**Modela:** El número de éxitos en $n$ repeticiones **independientes** de un mismo experimento de Bernoulli de parámetro $p$ (por ejemplo, número de caras en $n$ lanzamientos, o extracciones **con reemplazamiento**).

$X \sim \operatorname{Bin}(n, p)$:
$$ P\{X = k\} = \binom{n}{k} p^k (1-p)^{n-k} \quad k = 0, 1, \cdots, n $$
Cada secuencia concreta con $k$ éxitos tiene probabilidad $p^k(1-p)^{n-k}$ (independencia), y hay $\binom{n}{k}$ secuencias así. Que las probabilidades sumen $1$ es el binomio de Newton con $x = p$, $y = 1 - p$.

Escribiendo $X = X_1 + \cdots + X_n$ con $X_i \sim \operatorname{Ber}(p)$ independientes:
$$ \mathbb{E}[X] = np \qquad \operatorname{Var}(X) = np(1-p) $$

- **Reproductividad:** Si $X \sim \operatorname{Bin}(n, p)$ e $Y \sim \operatorname{Bin}(m, p)$ son independientes, $X + Y \sim \operatorname{Bin}(n + m, p)$.

> **Relacionado:** Repeticiones independientes y espacio producto en [[3. Probabilidad condicionada e independencia]].

## Geométrica
**Modela:** El número de ensayos de Bernoulli independientes necesarios hasta obtener el **primer éxito** (por ejemplo, lanzar un dado hasta sacar un $6$).

$X \sim \operatorname{Geo}(p)$:
$$ P\{X = k\} = (1-p)^{k-1} p \quad k = 1, 2, \cdots $$
(Los $k - 1$ primeros ensayos fallan y el $k$-ésimo acierta.) Su cola es $P\{X > m\} = (1-p)^m$, y usando $\mathbb{E}[X] = \sum_{m \ge 0} P\{X > m\}$:
$$ \mathbb{E}[X] = \frac{1}{p} \qquad \operatorname{Var}(X) = \frac{1-p}{p^2} $$

- **Falta de memoria:** Para $m, n \ge 0$:
$$ P\{X > m + n \mid X > m\} = P\{X > n\} $$
  Haber fallado $m$ veces no cambia lo que queda por esperar. Es la única distribución en $\mathbb{N}$ con esta propiedad.

> **Relacionado:** Que las probabilidades sumen $1$ es la serie geométrica de razón $1 - p$. Véase [[11. Series de números reales]].

> [!warning] Cuidado
> Algunos textos definen la geométrica como el número de **fracasos** antes del primer éxito, $Y = X - 1$, con soporte $\{0, 1, \cdots\}$, $P\{Y = k\} = (1-p)^k p$ y $\mathbb{E}[Y] = \frac{1-p}{p}$. Conviene comprobar qué convenio usa cada enunciado.

## Binomial negativa (Pascal)
**Modela:** El número de ensayos de Bernoulli independientes necesarios hasta obtener el **$r$-ésimo éxito**. Generaliza la geométrica ($r = 1$).

$X \sim \operatorname{BN}(r, p)$:
$$ P\{X = k\} = \binom{k-1}{r-1} p^r (1-p)^{k-r} \quad k = r, r+1, \cdots $$
(El $k$-ésimo ensayo es un éxito y en los $k-1$ anteriores hay exactamente $r - 1$ éxitos.) Como $X$ es suma de $r$ geométricas independientes (las esperas entre éxitos consecutivos):
$$ \mathbb{E}[X] = \frac{r}{p} \qquad \operatorname{Var}(X) = \frac{r(1-p)}{p^2} $$

## Hipergeométrica
**Modela:** El número de éxitos al extraer $n$ elementos **sin reemplazamiento** de una población de $N$ elementos, de los que $K$ son "éxitos" (por ejemplo, número de bolas rojas en una mano de $n$ bolas sacadas de una urna).

$X \sim \operatorname{HG}(N, K, n)$:
$$ P\{X = k\} = \frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}} \quad \max(0, n - N + K) \le k \le \min(n, K) $$
Es la regla de Laplace: se eligen $k$ de los $K$ éxitos y $n - k$ de los $N - K$ fracasos, entre $\binom{N}{n}$ manos posibles. Que sumen $1$ es la identidad de Vandermonde.

Con $p = K/N$, y usando que la $i$-ésima extracción es éxito con probabilidad $p$ (indicatrices no independientes):
$$ \mathbb{E}[X] = np \qquad \operatorname{Var}(X) = np(1-p) \, \frac{N-n}{N-1} $$

> [!info] Relación con la binomial
> La única diferencia con $\operatorname{Bin}(n, p)$ es el reemplazamiento. La esperanza coincide; la varianza es menor por el factor $\frac{N-n}{N-1}$, que tiende a $1$ cuando $N \to \infty$ con $n$ fijo. Para poblaciones grandes, $\operatorname{HG}(N, K, n) \approx \operatorname{Bin}(n, K/N)$.

## Poisson
**Modela:** El número de sucesos "raros" que ocurren en un intervalo de tiempo o espacio, cuando hay muchas oportunidades independientes y cada una tiene probabilidad pequeña (llamadas recibidas en una hora, erratas en una página). El parámetro $\lambda > 0$ es el número medio de sucesos.

$X \sim \operatorname{Poisson}(\lambda)$:
$$ P\{X = k\} = e^{-\lambda} \frac{\lambda^k}{k!} \quad k = 0, 1, 2, \cdots $$
Que sumen $1$ es la serie $\sum_{k \ge 0} \frac{\lambda^k}{k!} = e^\lambda$. Como $\mathbb{E}[X(X-1)] = \lambda^2$ y $\mathbb{E}[X^2] = \mathbb{E}[X(X-1)] + \mathbb{E}[X]$:
$$ \mathbb{E}[X] = \lambda \qquad \operatorname{Var}(X) = \lambda $$

- **Límite de binomiales:** Si $n \to \infty$ y $p_n \to 0$ con $n p_n \to \lambda$:
$$ \binom{n}{k} p_n^k (1 - p_n)^{n-k} \longrightarrow e^{-\lambda} \frac{\lambda^k}{k!} $$
  En la práctica, $\operatorname{Bin}(n, p) \approx \operatorname{Poisson}(np)$ para $n$ grande y $p$ pequeño.
- **Reproductividad:** Si $X \sim \operatorname{Poisson}(\lambda)$ e $Y \sim \operatorname{Poisson}(\mu)$ son independientes, $X + Y \sim \operatorname{Poisson}(\lambda + \mu)$.

> **Relacionado:** El límite usa $\left(1 - \frac{\lambda}{n}\right)^n \to e^{-\lambda}$ y la serie exponencial. Véase [[11. Series de números reales]].

## Resumen
| Distribución | Modela | $P\{X = k\}$ | $\mathbb{E}[X]$ | $\operatorname{Var}(X)$ |
|---|---|---|---|---|
| $\mathcal{U}\{1, \cdots, n\}$ | Valor equiprobable | $\frac{1}{n}$ | $\frac{n+1}{2}$ | $\frac{n^2-1}{12}$ |
| $\operatorname{Ber}(p)$ | Un ensayo | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ |
| $\operatorname{Bin}(n, p)$ | Éxitos en $n$ ensayos | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| $\operatorname{Geo}(p)$ | Ensayos hasta el 1.er éxito | $(1-p)^{k-1}p$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| $\operatorname{BN}(r, p)$ | Ensayos hasta el $r$-ésimo éxito | $\binom{k-1}{r-1}p^r(1-p)^{k-r}$ | $\frac{r}{p}$ | $\frac{r(1-p)}{p^2}$ |
| $\operatorname{HG}(N, K, n)$ | Éxitos sin reemplazamiento | $\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ | $\frac{nK}{N}$ | $n\frac{K}{N}\left(1-\frac{K}{N}\right)\frac{N-n}{N-1}$ |
| $\operatorname{Poisson}(\lambda)$ | Sucesos raros | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
