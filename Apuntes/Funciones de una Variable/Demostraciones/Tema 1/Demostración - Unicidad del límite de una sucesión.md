> Si la sucesión $(a_n)$ es convergente, su límite es único.

Asumamos por contradicción que la sucesión tiene como límites tanto $a$ como $a'$ con $a\neq a'$. Ahora, como $a$ es un límite de la sucesión, para cualquier real $\varepsilon > 0$ existe un $n_1$ natural tal que para cualquier $n\geq n_1$ tenemos
$$|a_n -a|<\varepsilon$$
y también, como $a'$ es otro limite para el cual existe otro $n_2$ tal que cualquier $n\geq n_2$:$$|a_n - a'|<\varepsilon$$
para trabajar con ambas expresiones, requerimos que $n > \max\lbrace n_1, n_2\rbrace$.

Veremos ahora que:$$|a_n-a| + |a_n - a'| = |a_n - a| + |a' - a_n| \geq |a_n - a - a_n + a'| = |a-a'|$$
Pero esto significaría que $$|a-a'| \leq |a_n-a| + |a_n - a'| < 2\varepsilon$$y como $2\varepsilon$ también puede tomar cualquier valor real positivo mayor que 0, tenemos que para cualquier elección de $\varepsilon$ la distancia entre $|a-a'|$ es menor que $2\varepsilon$, lo que implica que este valor es igual a 0, y por tanto $a=a'$, contradiciendo nuestra hipótesis. Por tanto, $a$ y $a'$ son el mismo valor, y el límite es único.