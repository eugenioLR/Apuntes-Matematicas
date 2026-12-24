> Si tenemos una sucesión $(a_n)$ que es monótona (creciente o decreciente) y acotada, esta será convergente.

Asumamos que $(a_n)$ es creciente, es decir, $a_n \leq a_{n+1}$ para todo $n \in \mathbb{N}$. Como está acotada, el conjunto de sus términos $\mathcal{A} = \lbrace a_n \mid n \in \mathbb{N} \rbrace$ también lo está, y al no ser vacío existe $a = \sup \mathcal{A} \in \mathbb{R}$.

Consideremos los intervalos $[a_k, a]$, que están encajados por ser $(a_n)$ creciente. Veamos que: $$\bigcap_{k \in \mathbb{N}} [a_k, a] = \lbrace a \rbrace$$
Está claro que $a$ pertenece a todos. Por otro lado, si $x < a$, entonces $x$ no es cota superior de $\mathcal{A}$, porque $a$ es la menor de ellas. Existe por tanto un $a_l$ con $x < a_l$, así que $x \notin [a_l, a]$ y no está en la intersección, por tanto $x$ no está en la intersección.

Sea ahora $\varepsilon > 0$. Como $a - \varepsilon < a$, no está en la intersección, así que existe un $k$ con $a - \varepsilon < a_k$. Al ser $(a_n)$ creciente, para todo $n \geq k$: $$a - \varepsilon < a_k \leq a_n \leq a$$

Es decir, $|a_n - a| < \varepsilon$, y por tanto $(a_n)$ converge a $a$.

Si $(a_n)$ es decreciente, $(-a_n)$ es creciente y acotada, así que converge, y por tanto $(a_n)$ también.