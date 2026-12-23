> Fuentes: Peter J. Cameron. Sets, Logic and Categories

## Sistemas formales

Un **sistema formal** está compuesto de varias partes:
- Un **alfabeto** $A$ que es un conjunto de símbolos.
- Un conjunto de **fórmulas**, consistiendo en cadenas o secuencias de símbolos de un alfabeto, junto a una regla para decidir si la cadena es una fórmula válida.
- Un conjunto de **axiomas**, donde cada axioma es una fórmula.
- Unas **reglas de inferencia** que transforman un número finito de fórmulas en otra fórmula.

Una **demostración** en un sistema formal es una secuencia de fórmulas obtenidas mediante reglas de inferencia de los axiomas o de fórmulas derivadas de estos axiomas.

Un **teorema** en un sistema formal es la fórmula final de una demostración.

Cuando se trata un sistema formal como un objeto matemático, las conclusiones obtenidas sobre él son llamadas **metateoremas**.

## Lógica proposicional

Ya estudiado, nos centraremos en detalles referentes a su sistema formal.

> **Relacionado:** conectores, tablas de verdad y tautologías en [[1. Lógica proposicional]].

Tendremos un conjunto de **variables proposicionales** $\lbrace p_0, p_1, \cdots\rbrace$ comúnmente llamadas por letras $p, q$, etc., **conectores lógicos** $\lbrace\land, \lor, \to, \leftrightarrow, \neg\rbrace$ y **paréntesis** $\lbrace), (\rbrace$.

Una variable proposicional es una fórmula. 

Si $\varphi$ y $\psi$ son fórmulas, entonces también lo son:
- $(\neg \varphi)$
- $(\varphi \lor \psi)$
- $(\varphi \land \psi)$
- $(\varphi \to \psi)$
- $(\varphi \leftrightarrow \psi)$

Con esto, quedan completamente definidas todas las fórmulas lógicas. Para decidir si una fórmula lógica es válida, se pueden representar las fórmulas como un árbol sintáctico.

Si tenemos $((\neg p) \leftrightarrow ((q \land r) \lor p))$, se representará como:
```tikz
%!tikz scale=1.5
\begin{document}
\begin{tikzpicture}[
  op/.style={draw, minimum size=6mm, inner sep=1pt},
  hoja/.style={circle, fill, inner sep=1.2pt}
]
\node[op, label=right:{$((\neg p) \leftrightarrow ((q \land r) \lor p))$}] (bic) at (0,0) {$\leftrightarrow$};
\node[op, label=left:{$(\neg p)$}] (neg) at (-1.3,-1.5) {$\neg$};
\node[op, label=right:{$((q \land r) \lor p)$}] (dis) at (1.3,-1.5) {$\lor$};
\node[hoja, label=below:{$p$}] (p1) at (-1.3,-2.8) {};
\node[op, label=right:{$(q \land r)$}] (con) at (1.3,-3) {$\land$};
\node[hoja, label=below:{$p$}] (p2) at (4,-3) {};
\node[hoja, label=below:{$q$}] (q) at (0.5,-4.3) {};
\node[hoja, label=below:{$r$}] (r) at (2.1,-4.3) {};
\draw (bic) -- (neg) (bic) -- (dis) (neg) -- (p1) (dis) -- (con) (dis) -- (p2) (con) -- (q) (con) -- (r);
\end{tikzpicture}
\end{document}
```

Además, a cada fórmula se le puede asignar un valor de verdad $\lbrace\mathrm{V}, \mathrm{F}\rbrace$, para formalizarlo, definimos la **función de evaluación lógica** que asigna cada fórmula a un único valor de verdad. Esto se hace primero asignando a cada variable un valor de verdad, y aplicando en cada conector las reglas de su tabla de verdad.

Decimos que una fórmula $\varphi$ es una **consecuencia lógica** del conjunto de fórmulas $\Sigma$ si todas las posibles evaluaciones $\mathrm{ev}$ que tienen $\mathrm{ev}(\sigma) = \mathrm{V}$ para todo $\sigma \in \Sigma$ tienen también $\mathrm{ev}(\varphi) = \mathrm{V}$. En definitiva, una función de evaluación tiene la forma $\mathrm{ev}: \Sigma \to \lbrace\mathrm{V}, \mathrm{F}\rbrace$, y cada fórmula define una función de verdad $\lbrace\mathrm{V}, \mathrm{F}\rbrace^n \to \lbrace\mathrm{V}, \mathrm{F}\rbrace$ cuando hay $n$ variables lógicas.

Respecto a los axiomas, hay tres esquemas de axiomas:
- **(A1)** $(\varphi \to (\psi \to \varphi))$
- **(A2)** $((\varphi \to (\psi \to \theta)) \to ((\varphi \to \psi) \to (\varphi \to \theta)))$
- **(A3)** $(((\neg \varphi) \to (\neg \psi)) \to (\psi \to \varphi))$

Donde cada una será un axioma para cada posible elección de fórmulas $\varphi, \psi, \theta$.

Tenemos una única regla de inferencia:
- **Modus ponens**: de las fórmulas $\varphi$ y $(\varphi \to \psi)$ se deduce $\psi$.

Una demostración de la fórmula $\varphi$ desde $\Sigma$ implica la inferencia de fórmulas de $\Sigma$ hasta $\varphi$, formando el nuevo conjunto de fórmulas $\Sigma' = \Sigma \cup \lbrace\varphi\rbrace$.

Cuando se escribe una demostración formal, se usa el símbolo $\vdash$ que indica que la fórmula ha sido demostrada. Por ejemplo, el siguiente metateorema:

**Teorema:** Dada la fórmula $\varphi$, la fórmula $(\varphi \to \varphi)$ es un teorema en lógica proposicional.

**Demostración:**

$$
\begin{array}{ll}
\vdash ((\varphi \to ((\varphi \to \varphi) \to \varphi)) \to ((\varphi \to (\varphi \to \varphi)) \to (\varphi \to \varphi))) & [\text{(A2) con } \varphi = \theta \text{ y } \psi = (\varphi \to \varphi)] \\
\vdash (\varphi \to ((\varphi \to \varphi) \to \varphi)) & [\text{(A1) con } \varphi = \varphi \text{ y } \psi = (\varphi \to \varphi)] \\
\vdash ((\varphi \to (\varphi \to \varphi)) \to (\varphi \to \varphi)) & [\text{Modus ponens}] \\
\vdash (\varphi \to (\varphi \to \varphi)) & [\text{(A1) con } \varphi = \psi] \\
\vdash (\varphi \to \varphi) & [\text{Modus ponens}]
\end{array}
$$

**Teorema:** Dado $\varphi$ que se deduce de $\Sigma \cup \lbrace\psi\rbrace$, entonces $(\psi \to \varphi)$ se deduce de $\Sigma$.

### Corrección y completitud

En este contexto, cuando hablamos de **corrección** decimos que todas las fórmulas demostrables desde $\Sigma$ son ciertas (se les asigna el valor de verdad $\mathrm{V}$) siempre que lo sean las de $\Sigma$, y **completitud** es que toda consecuencia lógica de $\Sigma$ puede ser demostrada desde $\Sigma$.

En lógica proposicional, decir que una fórmula es una consecuencia lógica de $\Sigma$ es equivalente a decir que se puede demostrar de $\Sigma$. El conjunto $\Sigma$ es **inconsistente** si tanto $\varphi$ como $(\neg \varphi)$ se deducen de $\Sigma$, y **consistente** si no se cumple para ninguna fórmula.

**Teorema de completitud y corrección proposicional:**
- Una fórmula es tautológica si y solo si es un teorema.
- Una fórmula es una consecuencia lógica de $\Sigma$ si y solo si se puede demostrar de $\Sigma$.
- $\Sigma$ es consistente si y solo si existe una evaluación $\operatorname{ev}(\sigma) = \mathrm{V}$ para todo $\sigma \in \Sigma$.

## Lógica de primer orden
