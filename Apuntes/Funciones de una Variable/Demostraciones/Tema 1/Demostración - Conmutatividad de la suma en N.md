> Dados $a,b,c \in \mathbb{N}$ demostrar que $a + b = b + a$

Lo demostramos por inducción sobre $b$:
- Para $b = 1$ tenemos $a + 1 = 1 + a \iff s(a) = 1+a$. 
  Para demostrar esto hacemos inducción sobre $a$:
	- Para $a=1$ tenemos $1 + 1 = 1 + 1$, que es trivialmente cierto
	- Para $a=k$ asumimos que $k + 1 = 1 + k$
	- Para $a = s(k)$ tenemos $s(k) + 1 = 1 + s(k) \iff s(k + 1) = s(1 + k)$, y como $s(x) = s(y)$ solo es cierto si $x = y$, tenemos $k+1 = 1+k$ justo como queríamos demostrar. $\Box$ 
- Para $b = l$ asumimos $a + l = l + a$
- Para $b = s(l)$ tenemos $a + s(l) = s(l) + a$, usando el resultado del [[Demostración - Asociatividad de la suma en N|teorema de asociatividad de la suma en N]] tendremos $a + (l+1) = (l + 1) + a \iff (a+l) + 1 = l + (1 + a)$ y por el teorema que demostramos en el paso 1, $s(a+l) = l + s(a) \implies s(a+l) = s(l+a)$, y esto solo es el caso si $a + l = l + a$  como queríamos demostrar. $\Box$ 