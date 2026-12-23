> Dados $a,b,c \in \mathbb{N}$ demostrar que si $a + c = b + c$ entonces $a = b$

Lo demostramos por inducción sobre $c$ para cualquier $a,b \in \mathbb{N}$:
- Para $c = 1$ tenemos $a+1=b+1 \implies s(a) = s(b)$ y por tanto $a = b$
- Para $c = k$ asumimos que si $a+k = b+k$ entonces $a = b$
- Para $c=s(k)$ tenemos $a + s(k) = b + s(k) \iff s(a + k) = s(b+k)$ y por tanto tenemos 
  $a+k=b+k$ lo que implica que $a=b$. $\Box$
