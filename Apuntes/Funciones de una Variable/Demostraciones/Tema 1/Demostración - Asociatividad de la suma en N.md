> Dados $a,b,c \in \mathbb{N}$ demostrar que $a + (b + c) = (a + b) + c$

Lo demostramos inducción sobre $c$:
- Para $c=1$: $$a + (b + 1) = (a + b) + 1 \iff a + s(b) = s(a+b)$$Lo cual es precisamente la definición de la suma en $\mathbb{N}$.
- Para $c = k$ asumimos que $a + (b + k) = (a + b) + k$
- Para $c = s(k)$, usamos la definición de la suma $m + s(n) = s(m + n)$:$$a + (b + s(k)) = (a + b) + s(k) \iff a + s(b+k) = s((a+b)+k) \iff s(a+(b+k)) =  s((a+b)+k)$$Y como tenemos la propiedad de que $s(x) = s(y)$, solamente cuando $x=y$, tenemos que                $a + (b+k) = (a+b)+k$ justo como queríamos demostrar. $\Box$
 