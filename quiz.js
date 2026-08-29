// ==========================
// SIMULADOR DE INGRESO
// ==========================

// Preguntas (ACTUALIZADAS A 20 PREGUNTAS DISTRIBUIDAS EN 5 MÓDULOS)
const questions = [
    // --- MATEMÁTICAS ---
    // --- MATEMÁTICAS ---
    {
      id: 1,
      block: 'MATEMÁTICAS',
      text: 'Si \\( x, y, z \\) son números reales tales que \\( x < y < z < 0 \\), entonces siempre es VERDAD que:',
      options: [
        'a) \\( |z-x|=x-z \\)',
        'b) \\( |2x+3y|=-2x-3y \\)',
        'c) \\( |z|=z \\)',
        'd) \\( |x+3y|=x+3y \\)'
      ],
      answer: 'b'
    },
    {
      id: 2,
      block: 'MATEMÁTICAS',
      text: 'Considerando las restricciones del caso, al simplificar la expresión:<br><br>\\( x^{2}\\left(1-\\frac{1}{x}\\right)^{2}\\left(\\frac{2x}{x^{2}-1}-\\frac{1}{x+1}\\right) \\)<br><br>se obtiene:',
      options: [
        'a) \\( x-1 \\)',
        'b) \\( x+1 \\)',
        'c) \\( 1-x \\)',
        'd) \\( \\frac{x-1}{x^{2}} \\)'
      ],
      answer: 'a'
    },
    {
      id: 3,
      block: 'MATEMÁTICAS',
      text: 'Si los polinomios \\( 3x+5 \\), \\( x+1 \\) y \\( x-1 \\) satisfacen la siguiente igualdad:<br><br>\\( 3x+5=k(x+1)+m(x-1) \\)<br><br>entonces, el valor de \\( 2k + 3m \\) es igual a:',
      options: [
        'a) 2',
        'b) 3',
        'c) 4',
        'd) 5'
      ],
      answer: 'd'
    },
    {
      id: 4,
      block: 'MATEMÁTICAS',
      text: 'Considere la siguiente secuencia:<br><br>1, 5, 14, 30, 55, ...<br><br>¿Cuál es el séptimo término de esta secuencia?',
      options: [
        'a) 79',
        'b) 91',
        'c) 104',
        'd) 140'
      ],
      answer: 'd'
    },
    {
      id: 5,
      block: 'MATEMÁTICAS',
      text: 'El gráfico muestra la función g, donde \\( g(x)=k(x+3)(x-3) \\) para alguna constante \\( k \\neq 0 \\). Si \\( g(a-1.2)=0 \\) y \\( a>0 \\) ¿Cuál es el valor de a?<br><br><img src="imagenes/matematicas_q5.jpg" alt="Parábola" style="width: 60%; max-width: 30%; height: auto; display: block; margin: 10px auto;">',
      options: [
        'a) -1,8',
        'b) 1,2',
        'c) 3',
        'd) 4,2'
      ],
      answer: 'd'
    },
    {
      id: 6,
      block: 'MATEMÁTICAS',
      text: 'En la tabla se muestra algunos valores para la función f. Si \\( f(x)=ka^{x} \\) para alguna constante k y a. ¿Cuál es el valor de a?<br><br><table border="1" style="border-collapse: collapse; text-align: center; width: 150px;"><tr><th>X</th><td>-1</td><td>0</td><td>1</td></tr><tr><th>f(x)</th><td>1/8</td><td>1/2</td><td>2</td></tr></table>',
      options: [
        'a) \\( \\frac{1}{2} \\)',
        'b) \\( \\frac{1}{4} \\)',
        'c) 2',
        'd) 4'
      ],
      answer: 'd'
    },
    {
      id: 7,
      block: 'MATEMÁTICAS',
      text: 'Considere la función escalonada \\( h(x)=[x] \\) (función techo) y la función afín \\( f(x)=2x-1 \\). ¿Cuál es el valor de \\( (h-f)(1.2) \\)?',
      options: [
        'a) 0,6',
        'b) 1,4',
        'c) 0,4',
        'd) -0,4'
      ],
      answer: 'a'
    },
    {
      id: 8,
      block: 'MATEMÁTICAS',
      text: 'Escoja la opción que mejor completa la analogía dada.<br><br><img src="imagenes/matematicas_q8.jpg" alt="Analogía gráfica" style="width: 80%; max-width: 50%; height: auto; display: block; margin: 10px auto;">',
      options: [
        'a) Opción 1',
        'b) Opción 2',
        'c) Opción 3',
        'd) Opción 4'
      ],
      answer: 'd'
    },
    {
      id: 9,
      block: 'MATEMÁTICAS',
      text: 'Determine el conjunto solución de la siguiente inecuación: <br><br>\\( \\frac{|x-2|-3}{x^{2}-1} \\le 0 \\)',
      options: [
        'a) \\( (-\\infty,-1)\\cup[1,5] \\)',
        'b) \\( (-1,1)\\cup[5,\\infty) \\)',
        'c) \\( [-1,1]\\cup\\{5\\} \\)',
        'd) \\( (1,5] \\)' 
      ],
      answer: 'd' 
    },
    {
      id: 10,
      block: 'MATEMÁTICAS',
      text: 'Sean los conjuntos \\( Re_{x}=Re_{y}=\\mathbb{R} \\) y el sistema de ecuaciones lineales (S.E.L):<br><br>\\( \\begin{cases} 2x-3y=1 \\\\\\\\ 4x+ay=b \\end{cases} \\)<br><br>Para que el S.E.L sea INCONSISTENTE, debe cumplirse que:',
      options: [
        'a) \\( (a=-6)\\wedge(b=2) \\)',
        'b) \\( (a=-6)\\wedge(b \\neq 2) \\)',
        'c) \\( (b \\neq 2) \\)',
        'd) \\( (a \\in \\mathbb{R}^{+})\\wedge(b \\in \\mathbb{R}^{-}) \\)'
      ],
      answer: 'b'
    },
    {
      id: 11,
      block: 'MATEMÁTICAS',
      text: 'Considerando las restricciones del caso, al simplificar la expresión:<br><br>\\( 2\\left(\\frac{a^{2}+b^{2}}{a^{2}-b^{2}}-\\frac{a+b}{a-b}\\right)^{-1}\\left(\\frac{a+b}{ab}\\right)^{-1} \\)<br><br>Se obtiene:',
      options: [
        'a) \\( a-b \\)',
        'b) \\( a+b \\)',
        'c) \\( \\frac{1}{a-b} \\)',
        'd) \\( b-a \\)'
      ],
      answer: 'd'
    },
    {
      id: 12,
      block: 'MATEMÁTICAS',
      text: 'Se define \\( (A\\Delta B)=A-B \\); entonces, el valor de \\( [(5\\Delta 1)\\Delta (3\\Delta 2)] \\) es igual a:',
      options: [
        'a) 3',
        'b) 5',
        'c) 2',
        'd) 1'
      ],
      answer: 'a'
    },
    {
      id: 13,
      block: 'MATEMÁTICAS',
      text: 'Determine el dominio de la función producto \\( (f \\cdot g)(x) \\) sabiendo que:<br><br>\\( f(x)=\\frac{1}{\\sqrt{x-2}} \\) y \\( g(x)=x^{2}-9 \\)',
      options: [
        'a) \\( [2,\\infty) \\)',
        'b) \\( (2,\\infty) \\)',
        'c) \\( (-\\infty,-3)\\cup(3,\\infty) \\)',
        'd) \\( [2,3)\\cup(3,\\infty) \\)'
      ],
      answer: 'b'
    },
    {
      id: 14,
      block: 'MATEMÁTICAS',
      text: 'Sea f una función por tramos cuya regla de correspondencia es:<br><br>\\( f(x)=\\begin{cases} x-1, & -2 \\le x < 0 \\\\\\\\ x^{2}, & -2 \\le x \\le 2 \\\\\\\\ 1, & x > 2 \\end{cases} \\)<br><br>Entonces el rango de f es:',
      options: [
        'a) \\( rg\\;f=[-3,4] \\)',
        'b) \\( rg\\;f=[-3,-1)\\cup[0,1)\\cup(1,4] \\)',
        'c) \\( rg\\;f=[-3,-1)\\cup[0,4] \\)',
        'd) \\( rg\\;f=[-3,-1)\\cup(0,1) \\)'
      ],
      answer: 'c'
    },
    {
      id: 15,
      block: 'MATEMÁTICAS',
      text: 'Sea una progresión aritmética de diferencia común d. Si se suma una misma constante \\( k \\in \\mathbb{R} \\) a cada uno de sus términos, ¿qué ocurre con la sucesión resultante?',
      options: [
        'a) Se convierte en una progresión geométrica de razón k',
        'b) Sigue siendo una progresión aritmética pero su diferencia común ahora es d + k',
        'c) Deja de ser una progresión porque se modifica cada uno de sus términos.',
        'd) Sigue siendo una progresión aritmética con la misma diferencia común d'
      ],
      answer: 'd'
    },
    {
      id: 16,
      block: 'MATEMÁTICAS',
      text: 'Dados los números reales m, n y p definidos así:<br><br>\\( m=10^{\\log(\\sqrt{10})} ; n=e^{2-\\ln(e)} ; p=\\log_{2}(16) \\)<br><br>¿cuál de las siguientes relaciones de orden es correcta?',
      options: [
        'a) \\( p < m < n \\)',
        'b) \\( n < m < p \\)',
        'c) \\( m < p < n \\)',
        'd) \\( n < p < m \\)'
      ],
      answer: 'b'
    },
    {
      id: 17,
      block: 'MATEMÁTICAS',
      text: 'Determine el conjunto solución de la siguiente inecuación:<br><br>\\( \\frac{|x-2|-3}{x^{2}-1} \\le 0 \\)',
      options: [
        'a) \\( (-\\infty,-1)\\cup[1,5] \\)',
        'b) \\( (-1,1)\\cup[5,\\infty) \\)',
        'c) \\( [-1,1]\\cup\\{5\\} \\)',
        'd) \\( (1,5] \\)'
      ],
      answer: 'd'
    },
    {
      id: 18,
      block: 'MATEMÁTICAS',
      text: 'Al dividir el polinomio <br><br>\\( p(x) = x^{3} - (3k + 1)x^{2} - (2k - 1)x + 5 \\)<br><br>entre \\( x + 1 \\), se obtiene residuo 5. ¿Cuál es el valor de \\( 2k + 3 \\)?',
      options: [
        'a) -2',
        'b) 2',
        'c) 3',
        'd) -3'
      ],
      answer: 'd'
    },
    {
      id: 19,
      block: 'MATEMÁTICAS',
      text: 'En la figura (que no está a escala), el radio de la circunferencia mide \\( a\\sqrt{2} \\) cm y el triángulo ABC que está inscrito en ella es isósceles. Si \\( \\overline{BC} \\) es un diámetro de la circunferencia, el perímetro del triángulo, en cm, es:<br><br><img src="imagenes/matematicas_q19.jpg" alt="Circunferencia y triángulo" style="width: 40%; max-width: 20%; height: auto; display: block; margin: 10px auto;">',
      options: [
        'a) \\( a(2-\\sqrt{2}) \\)',
        'b) \\( a(2+\\sqrt{2}) \\)',
        'c) \\( 2a(2-\\sqrt{2}) \\)',
        'd) \\( 2a(2+\\sqrt{2}) \\)'
      ],
      answer: 'd'
    },
    {
      id: 20,
      block: 'MATEMÁTICAS',
      text: 'Sea \\( k \\in \\mathbb{R} \\) y <br><br>\\( A = \\begin{pmatrix} k & 1 \\\\\\\\ 3 & k-2 \\end{pmatrix} \\)<br><br>¿Cuál es la suma de todos los valores de k para los cuales la matriz A no es invertible?',
      options: [
        'a) -1',
        'b) 1',
        'c) 2',
        'd) 4'
      ],
      answer: 'c'
    },

    // --- FÍSICA ---
    // --- FÍSICA ---
    {
      id: 21, /* Ajusta este ID según el orden en tu archivo general, asumo que sigue después de Matemáticas */
      block: 'FÍSICA',
      text: 'La velocidad de propagación de una onda en una cuerda tensa está dada por la ecuación \\( v=F^{x}\\mu^{y} \\), donde v es la velocidad \\( (LT^{-1}) \\), F es la fuerza de tensión \\( (MLT^{-2}) \\) y \\( \\mu \\) es la densidad lineal de masa \\( (ML^{-1}) \\) ¿Cuáles deben ser los valores de x e y para que la ecuación sea dimensionalmente correcta?',
      options: [
        'a) \\( x=\\frac{1}{2} ; y=\\frac{1}{2} \\)',
        'b) \\( x=\\frac{1}{2} ; y=-\\frac{1}{2} \\)',
        'c) \\( x=-\\frac{1}{2} ; y=\\frac{1}{2} \\)',
        'd) \\( x=1 ; y=-1 \\)'
      ],
      answer: 'b'
    },
    {
      id: 22,
      block: 'FÍSICA',
      text: 'La luz viaja en el vacío a una velocidad aproximada de \\( 3\\times10^{8}\\frac{m}{s} \\). Un pulso de láser tarda apenas 20 nanosegundos (ns) en atravesar un componente electrónico. ¿Qué distancia, expresada en centímetros (cm), recorrió el pulso de láser?',
      options: [
        'a) \\( 6\\times10^{1} \\text{ cm} \\)',
        'b) \\( 6\\times10^{-1} \\text{ cm} \\)',
        'c) \\( 6\\times10^{2} \\text{ cm} \\)',
        'd) \\( 6\\times10^{0} \\text{ cm} \\)'
      ],
      answer: 'c'
    },
    {
      id: 23,
      block: 'FÍSICA',
      text: 'Para que el vector \\( P=2\\hat{i}+k\\hat{j} \\) sea perpendicular al vector \\( Q=4\\hat{i}-2\\hat{j} \\), el valor de la constante k debe ser:',
      options: [
        'a) 4',
        'b) -4',
        'c) 2',
        'd) 0'
      ],
      answer: 'a'
    },
    {
      id: 24,
      block: 'FÍSICA',
      text: 'Lea el siguiente enunciado y seleccione la opción correcta: ¿cuál es el vector unitario de \\( v=(0,-5,1) \\)?',
      options: [
        'a) \\( (0,-\\frac{5\\sqrt{26}}{26},\\frac{\\sqrt{26}}{26}) \\)',
        'b) \\( (0,-\\frac{\\sqrt{26}}{26},\\frac{\\sqrt{26}}{26}) \\)',
        'c) \\( (0,-\\frac{\\sqrt{6}}{6},\\frac{\\sqrt{6}}{6}) \\)',
        'd) \\( (0,-\\frac{5}{\\sqrt{26}},-\\frac{\\sqrt{6}}{26}) \\)'
      ],
      answer: 'a'
    },
    {
      id: 25,
      block: 'FÍSICA',
      text: 'Dos móviles, A y B, se mueven en una misma trayectoria rectilínea con velocidades constantes de \\( 20 \\text{ m/s} \\) y \\( 30 \\text{ m/s} \\) respectivamente, en sentidos opuestos. Si inicialmente están separados por una distancia de 500 metros, ¿en cuánto tiempo se encuentran?',
      options: [
        'a) 25 segundos',
        'b) 50 segundos',
        'c) 100 segundos',
        'd) 10 segundos'
      ],
      answer: 'd'
    },
    {
      id: 26,
      block: 'FÍSICA',
      text: 'Un proyectil es lanzado con una velocidad inicial \\( v_{0} \\) y un ángulo de inclinación \\( \\theta \\) respecto a la horizontal. En el punto más alto de su trayectoria, es correcto afirmar que:',
      options: [
        'a) La velocidad total del proyectil es cero.',
        'b) La aceleración del proyectil es cero.',
        'c) La componente vertical de la velocidad \\( (v_{y}) \\) es cero, pero la horizontal \\( (v_{x}) \\) persiste.',
        'd) La componente horizontal de la velocidad \\( (v_{x}) \\) es cero, pero la vertical \\( (v_{y}) \\) persiste.'
      ],
      answer: 'c'
    },
    {
      id: 27,
      block: 'FÍSICA',
      text: 'Dos esferas de metal idénticas se encuentran a la misma altura. La esfera A se deja caer libremente, mientras que la esfera B es lanzada horizontalmente con gran velocidad al mismo tiempo. ¿Cuál llegará primero al suelo?',
      options: [
        'a) La esfera A, porque recorre una distancia menor.',
        'b) La esfera B, porque su velocidad inicial es mayor.',
        'c) Depende de qué tan fuerte se lance la esfera B.',
        'd) Ambas llegan al mismo tiempo.'
      ],
      answer: 'd'
    },
    {
      id: 28,
      block: 'FÍSICA',
      text: 'Un motor de una licuadora parte de una velocidad angular inicial de \\( 2 \\text{ rad/s} \\) y acelera de forma constante hasta alcanzar una velocidad de \\( 8 \\text{ rad/s} \\). Si durante este proceso el motor giró un ángulo total de 25 rad, ¿cuánto tiempo tardó en realizar este cambio de velocidad?',
      options: [
        'a) 2,5 s',
        'b) 5 s',
        'c) 4 s',
        'd) 10 s'
      ],
      answer: 'b'
    },
    {
      id: 29,
      block: 'FÍSICA',
      text: 'Se tiene un objeto de masa m localizado en un plano inclinado. La fuerza normal que el plano ejerce sobre el objeto, respecto al peso del objeto es:',
      options: [
        'a) igual',
        'b) mayor',
        'c) menor',
        'd) no hay presencia de fuerza normal'
      ],
      answer: 'c'
    },
    {
      id: 30,
      block: 'FÍSICA',
      text: 'Un pasajero de 60 kg viaja en un auto que toma una curva de 40 m de radio a una rapidez constante de \\( 20 \\text{ m/s} \\). ¿Qué magnitud de "fuerza centrífuga" siente el pasajero empujándolo hacia la puerta?',
      options: [
        'a) 300 N',
        'b) 600 N',
        'c) 1200 N',
        'd) 200 N'
      ],
      answer: 'b'
    },
    {
      id: 31,
      block: 'FÍSICA',
      text: 'Un motor realiza 24000 J de trabajo útil en 15 s. Si su eficiencia es del 80%, ¿cuál es la potencia que el motor debe consumir?',
      options: [
        'a) 1280 W',
        'b) 1600 W',
        'c) 1920 W',
        'd) 2000 W'
      ],
      answer: 'd'
    },
    {
      id: 32,
      block: 'FÍSICA',
      text: 'Un bloque de 2 kg parte del reposo desde una altura de 20 m y desciende hasta un punto situado a 5 m de altura. Durante el recorrido, las fuerzas de rozamiento disipan 60 J de energía. ¿Cuál es la energía cinética del bloque en ese punto? Considere \\( g=10 \\text{ m/s}^{2} \\).',
      options: [
        'a) 100 J',
        'b) 240 J',
        'c) 300 J',
        'd) 340 J'
      ],
      answer: 'b'
    },
    {
      id: 33,
      block: 'FÍSICA',
      text: 'Un cuerpo se desplaza 8 m horizontalmente mientras actúa sobre él una fuerza de 50 N que forma un ángulo de \\( 60^{\\circ} \\) con la dirección del desplazamiento. Simultáneamente, una fuerza de rozamiento constante de 10 N se opone al movimiento. ¿Cuál es el trabajo neto realizado sobre el cuerpo? (Considerar \\( \\sin 60^{\\circ} =\\frac{\\sqrt{3}}{2} \\) y \\( \\cos 60^{\\circ}=\\frac{1}{2} \\))',
      options: [
        'a) 120 J',
        'b) 200 J',
        'c) 280 J',
        'd) 400 J'
      ],
      answer: 'a'
    },
    {
      id: 34,
      block: 'FÍSICA',
      text: 'Una fuente ideal de 12 V se conecta a una resistencia de \\( 4 \\; \\Omega \\) que está en serie con dos resistencias de \\( 6 \\; \\Omega \\) y \\( 3 \\; \\Omega \\) conectadas en paralelo entre sí. ¿Cuál es la corriente que circula por la resistencia de \\( 3 \\; \\Omega \\)? Nota: \\( \\Omega=\\text{ohmio} \\); \\( A=\\text{amperios} \\)',
      options: [
        'a) 0,67 A',
        'b) 1,33 A',
        'c) 2,00 A',
        'd) 4,00 A'
      ],
      answer: 'b'
    },
    {
      id: 35,
      block: 'FÍSICA',
      text: 'Un conductor rectilíneo de 0,50 m de longitud transporta una corriente de 4 A (amperios) dentro de un campo magnético uniforme de 0,30 T (teslas). Si el conductor forma un ángulo de \\( 30^{\\circ} \\) con la dirección del campo magnético, ¿cuál es la magnitud de la fuerza magnética que actúa sobre él? (Considerar \\( \\sin 30^{\\circ}=\\frac{1}{2} \\) y \\( \\cos 30^{\\circ}=\\frac{\\sqrt{3}}{2} \\))',
      options: [
        'a) 0,30 N',
        'b) 0,52 N',
        'c) 0,60 N',
        'd) 1,20 N'
      ],
      answer: 'a'
    },
    {
      id: 36,
      block: 'FÍSICA',
      text: 'Una barra uniforme horizontal de 4 m de longitud y peso 200 N está articulada a una pared por su extremo izquierdo. En su extremo derecho cuelga verticalmente una carga de 300 N. Un cable unido al extremo derecho de la barra la mantiene en equilibrio y forma un ángulo de \\( 30^{\\circ} \\) sobre la horizontal. ¿Cuál es la tensión del cable? (Considerar \\( \\sin 30^{\\circ}=\\frac{1}{2} \\) y \\( \\cos 30^{\\circ}=\\frac{\\sqrt{3}}{2} \\))',
      options: [
        'a) 400 N',
        'b) 600 N',
        'c) 800 N',
        'd) 1000 N'
      ],
      answer: 'c'
    },
    {
      id: 37,
      block: 'FÍSICA',
      text: 'Un bloque de 10 kg se mueve sobre una superficie horizontal rugosa. Se lo hala mediante una fuerza de 50 N que forma un ángulo de \\( 37^{\\circ} \\) sobre la horizontal. Si el coeficiente de fricción cinética entre el bloque y la superficie es 0,20 ¿cuál es la aceleración del bloque? (Considere \\( g=10 \\frac{m}{s^{2}} \\) además: \\( \\cos 37^{\\circ} = 0,8 \\) y \\( \\sin 37^{\\circ}=0,6 \\)).',
      options: [
        'a) \\( 1,4 \\text{ m/s}^{2} \\)',
        'b) \\( 2,0 \\text{ m/s}^{2} \\)',
        'c) \\( 2,6 \\text{ m/s}^{2} \\)',
        'd) \\( 4,0 \\text{ m/s}^{2} \\)'
      ],
      answer: 'c'
    },
    {
      id: 38,
      block: 'FÍSICA',
      text: 'El movimiento de una partícula en línea recta durante 30 s se representa en el gráfico v vs. t adjunto. ¿Cuál fue el desplazamiento de la partícula para todo el recorrido?<br><br><img src="imagenes/fisica_q18.jpg" alt="Gráfico de velocidad vs tiempo" style="width: 40%; max-width: 60%; height: auto; display: block; margin: 10px auto;">',
      options: [
        'a) 500 m',
        'b) 400 m',
        'c) 300 m',
        'd) 200 m'
      ],
      answer: 'c'
    },
    {
      id: 39,
      block: 'FÍSICA',
      text: 'Un río tiene una corriente de \\( 4,0 \\text{ m/s} \\). Una persona decide nadar en el río y se lanza de manera perpendicular a la corriente. Si en aguas tranquilas él puede nadar a razón de \\( 5,0 \\text{ m/s} \\), ¿cuál es la rapidez de la persona con respecto a un observador estacionario?',
      options: [
        'a) \\( 6.4 \\text{ m/s} \\)',
        'b) \\( 1.0 \\text{ m/s} \\)',
        'c) \\( 4.6 \\text{ m/s} \\)',
        'd) \\( 7.7 \\text{ m/s} \\)'
      ],
      answer: 'a' /* Nota: Numéricamente da ~6.4 m/s (Pitágoras de 4 y 5). Probablemente la opción A tiene un error de tipeo en el examen original (5.4 en vez de 6.4), pero se marca la 'a' asumiendo este detalle */
    },
    {
      id: 40,
      block: 'FÍSICA',
      text: 'En la figura se observa un péndulo cónico: Un pequeño cuerpo que describe un círculo horizontal moviéndose con rapidez constante, en el extremo de una cuerda de longitud L. Determinar el período del movimiento del cuerpo, si \\( L=20 \\text{ cm} \\) y \\( \\theta=30^{\\circ} \\).<br><br><img src="imagenes/fisica_q20.jpg" alt="Péndulo cónico" style="width: 30%; max-width: 40%; height: auto; display: block; margin: 10px auto;">',
      options: [
        'a) 0,83 s',
        'b) 0,72 s',
        'c) 0,64 s',
        'd) 0,55 s'
      ],
      answer: 'a'
    },

    // --- QUIMICA ---

    {
  id: 41, 
  block: 'QUÍMICA',
  text: '1. El disulfuro de dihidrógeno \\( (H_{2}S_{2}) \\) presenta una estructura no plana, con los dos átomos de hidrógeno en planos distintos:<br><br><img src="imagenes/quimica_q1.jpg" alt="Estructura del disulfuro de dihidrógeno" style="width: 40%; max-width: 40%; height: auto; display: block; margin: 10px auto;"><br><br>Se observa que: \\( \\mathbf{d_{(S-H)}=1,34\\mathring{A}} \\) y \\( \\mathbf{d_{(S-S)}=205\\times10^{-12} \\text{ m}} \\). (Nota: \\( \\mathbf{1\\mathring{A}=10^{-10}\\text{m}} \\))<br><br>Determine la suma de todas las longitudes de enlace en nanómetro (nm).',
  options: [
    'a) 0,473 nm',
    'b) 0,405 nm',
    'c) 0,358 nm',
    'd) 0,550 nm'
  ],
  answer: 'a'
},
   {
      id: 42,
      block: 'QUÍMICA',
      text: '¿Cuál de los siguientes grupos está constituido exclusivamente por compuestos químicos?',
      options: [
        'a) Nitrógeno&nbsp; \\( (N_{2}) \\) &nbsp;y amoníaco&nbsp; \\( (NH_{3}) \\)',
        'b) Ácido sulfúrico&nbsp; \\( (H_{2}SO_{4}) \\) &nbsp;y metano&nbsp; \\( (CH_{4}) \\)',
        'c) Cal viva (CaO) y diamante (C)',
        'd) Latón (aleación) y dióxido de carbono&nbsp; \\( (CO_{2}) \\)'
      ],
      answer: 'b'
    },
    {
      id: 43,
      block: 'QUÍMICA',
      text: 'La unidad discreta más pequeña de un compuesto molecular es ________, mientras que la unidad más pequeña de un elemento que conserva su identidad química es ________.',
      options: [
        'a) una molécula - un átomo',
        'b) un átomo - una molécula',
        'c) una unidad fórmula - un electrón',
        'd) un mol - un átomo'
      ],
      answer: 'a'
    },
    {
      id: 44,
      block: 'QUÍMICA',
      text: 'Señale la relación incorrecta.',
      options: [
        'a) Reacción de combinación: \\( CaO + CO_{2} \\rightarrow CaCO_{3} \\)',
        'b) Compuesto químico: NaCl',
        'c) Mezcla: agua destilada',
        'd) Sustancia simple: Fe'
      ],
      answer: 'c'
    },
    {
      id: 45,
      block: 'QUÍMICA',
      text: 'Seleccione la opción que contiene únicamente propiedades intensivas.',
      options: [
        'a) Masa y temperatura.',
        'b) Volumen y presión.',
        'c) Energía interna y temperatura de ebullición.',
        'd) Densidad y viscosidad.'
      ],
      answer: 'd'
    },
    {
      id: 46,
      block: 'QUÍMICA',
      text: 'Respecto a los isótopos del carbono: \\( _{6}^{12}C \\), \\( _{6}^{13}C \\), \\( _{6}^{14}C \\) señale la afirmación incorrecta.',
      options: [
        'a) Los tres isótopos poseen 6 protones y, cuando son eléctricamente neutros, 6 electrones.',
        'b) El&nbsp; \\( _{6}^{14}C \\) &nbsp;posee 8 neutrones y es un isótopo radiactivo.',
        'c) El&nbsp; \\( _{6}^{12}C \\) &nbsp;es el isótopo natural más abundante del carbono.',
        'd) El&nbsp; \\( _{6}^{12}C \\) &nbsp;y&nbsp; \\( _{6}^{13}C \\) &nbsp;poseen exactamente las mismas propiedades físicas.'
      ],
      answer: 'd'
    },
    {
      id: 47,
      block: 'QUÍMICA',
      text: 'De las siguientes partículas subatómicas: positrón, neutrón, protón, electrón y pión, identifique el par cuyos integrantes poseen tres quarks de valencia.',
      options: [
        'a) protón; electrón',
        'b) neutrón; protón',
        'c) electrón; pión',
        'd) positrón; neutrón'
      ],
      answer: 'b'
    },
    {
      id: 48,
      block: 'QUÍMICA',
      text: '¿Cuál de las siguientes afirmaciones describe correctamente una diferencia fundamental entre el modelo atómico de Bohr y el modelo mecano-cuántico?',
      options: [
        'a) En el modelo de Bohr, la energía del electrón puede tomar cualquier valor; en el modelo mecano-cuántico, solo puede adoptar valores cuantizados.',
        'b) En el modelo de Bohr, el electrón se describe exclusivamente como una onda; en el modelo mecano-cuántico, exclusivamente como una partícula.',
        'c) En el modelo de Bohr, el electrón se mueve en órbitas circulares definidas con radios y energías determinados; en el modelo mecano-cuántico, su estado se describe mediante orbitales asociados a distribuciones de probabilidad, sin asignarle una trayectoria definida.',
        'd) En el modelo de Bohr, los electrones se desplazan en órbitas elípticas; en el modelo mecano-cuántico, se desplazan en órbitas circulares.'
      ],
      answer: 'c'
    },
    {
      id: 49,
      block: 'QUÍMICA',
      text: 'Sobre la configuración electrónica del átomo neutro de oxígeno \\( (O, Z=8) \\) en su estado fundamental, considere las siguientes afirmaciones:<br>I. Su configuración electrónica es \\( 1s^{2}2s^{2}2p^{4} \\)<br>II. El nivel de valencia es el nivel \\( n=2 \\).<br>III. Tiene un total de 4 electrones de valencia.<br>IV. La distribución de los electrones en el subnivel 2p cumple la regla de Hund.<br><br>Son incorrectas:',
      options: [
        'a) Solo III',
        'b) I y II',
        'c) II y IV',
        'd) I, III y IV'
      ],
      answer: 'a'
    },
    {
      id: 50,
      block: 'QUÍMICA',
      text: '¿Cuál de los siguientes metales reacciona con ácido clorhídrico diluido \\( (HCl) \\) liberando gas hidrógeno \\( (H_{2}) \\)?',
      options: [
        'a) Cu (cobre)',
        'b) Zn (zinc)',
        'c) Ag (plata)',
        'd) Au (oro)'
      ],
      answer: 'b'
    },
    {
      id: 51,
      block: 'QUÍMICA',
      text: '¿Cuál de las siguientes alternativas presenta, respectivamente, un metal alcalino, un halógeno y un gas noble?',
      options: [
        'a) Na, Ar, I',
        'b) K, Cl, Ne',
        'c) Mg, F, He',
        'd) Cs, O, Rn'
      ],
      answer: 'b'
    },
    {
      id: 52,
      block: 'QUÍMICA',
      text: 'Indique la proposición correcta respecto a las tendencias periódicas de los elementos.',
      options: [
        'a) En un grupo, el radio atómico generalmente disminuye al descender.',
        'b) En un período, la primera energía de ionización generalmente aumenta de derecha a izquierda.',
        'c) En un período, la electronegatividad generalmente aumenta de izquierda a derecha.',
        'd) En un grupo, el carácter metálico generalmente disminuye al descender.'
      ],
      answer: 'c'
    },
    {
      id: 53,
      block: 'QUÍMICA',
      text: 'Considere las siguientes reacciones de metales con agua líquida a temperatura ambiente:<br>I. \\( 2K(s) + 2H_{2}O(l) \\rightarrow 2KOH(aq) + H_{2}(g) \\)<br>II. \\( Ca(s) + 2H_{2}O(l) \\rightarrow Ca(OH)_{2} + H_{2}(g) \\)<br>III. \\( 2Na(s) + 2H_{2}O(l) \\rightarrow 2NaOH(aq) + H_{2}(g) \\)<br>IV. \\( Mg(s) + 2H_{2}O(l) \\rightarrow Mg(OH)_{2}(s) + H_{2}(g) \\)<br><br>Considerando condiciones comparables y la tendencia cualitativa de reactividad de estos metales frente al agua líquida a temperatura ambiente, ¿cuál es el orden de mayor a menor reactividad?',
      options: [
        'a) III, I, II, IV',
        'b) I, II, III, IV',
        'c) IV, II, III, I',
        'd) I, III, II, IV'
      ],
      answer: 'd'
    },
    {
      id: 54,
      block: 'QUÍMICA',
      text: 'Se combinan los elementos químicos: A \\( (Z=8) \\) y B \\( (Z=17) \\). Halle la fórmula y el tipo de enlace en el compuesto formado.',
      options: [
        'a) AB, iónico',
        'b) AB, covalente',
        'c) \\( AB_{2} \\), iónico',
        'd) \\( AB_{2} \\), covalente'
      ],
      answer: 'd'
    },
    {
      id: 55,
      block: 'QUÍMICA',
      text: '¿Cuál de las siguientes representaciones de Lewis corresponde correctamente a la unidad fórmula del óxido de potasio, \\( K_{2}O \\)?',
      options: [
        'a) \\( K-O-K \\)',
        'b) \\( [K]^{+}[:O:]^{2-}[K]^{+} \\)',
        'c) \\( K:[O]:K \\)',
        'd) \\( [K]^{2+}[:O:]^{2-} \\)'
      ],
      answer: 'b'
    },
    {
      id: 56,
      block: 'QUÍMICA',
      text: '¿En cuál de las siguientes parejas el átomo de nitrógeno presenta hibridación sp en ambos compuestos?',
      options: [
        'a) \\( HNO_{3} \\) &nbsp;y&nbsp; \\( NH_{3} \\)',
        'b) \\( N_{2}O_{3} \\) &nbsp;y&nbsp; \\( NCl_{3} \\)',
        'c) HOCN y HCN',
        'd) \\( N_{2}O_{5} \\) &nbsp;y&nbsp; \\( NO_{2} \\)'
      ],
      answer: 'c'
    },
    {
      id: 57,
      block: 'QUÍMICA',
      text: 'Un elemento X, con estado de oxidación +5, forma un oxoanión que contiene tres átomos de oxígeno. Si este anión forma una sal neutra con cobre(I), ¿cuál es la fórmula de la sal?',
      options: [
        'a)&nbsp; \\( Cu_{2}XO_{3} \\)',
        'b)&nbsp; \\( Cu(XO_{3})_{2} \\)',
        'c)&nbsp; \\( CuXO_{3} \\)',
        'd)&nbsp; \\( Cu_{3}XO_{3} \\)'
      ],
      answer: 'c'
    },
    {
      id: 58,
      block: 'QUÍMICA',
      text: '¿Cuál de las siguientes opciones presenta, en el mismo orden, los nombres correctos de los aniones \\( NO_{2}^{-} \\) ; \\( HSO_{4}^{-} \\) ; \\( CO_{3}^{2-} \\)?',
      options: [
        'a) Nitrito, hidrogenosulfato y carbonato',
        'b) Nitrato, hidrogenosulfato y carbonato.',
        'c) Nitrito, hidrogenosulfito y carbonato.',
        'd) Nitrito, sulfato y hidrogenocarbonato.'
      ],
      answer: 'a'
    },
    {
      id: 59,
      block: 'QUÍMICA',
      text: 'Para la siguiente reacción redox del cobre con ácido nítrico diluido:<br><br>\\( Cu + HNO_{3} \\rightarrow Cu(NO_{3})_{2} + NO + H_{2}O \\)<br><br>Indique verdadero (V) o falso (F) según corresponda.<br>I. Por cada mol de cobre que actúa como agente reductor, se transfieren 2 mol de electrones.<br>II. En la ecuación balanceada, la suma de los coeficientes estequiométricos de los reactivos es 11.<br>III. Se producen 4 mol de agua por cada 3 mol de \\( Cu(NO_{3})_{2} \\) formado.',
      options: [
        'a) VVF',
        'b) VVV',
        'c) VFV',
        'd) FFV'
      ],
      answer: 'b'
    },
    {
      id: 60,
      block: 'QUÍMICA',
      text: 'En el compuesto \\( X_{2}Y_{5} \\), el peso equivalente del elemento X es igual a 15. ¿Cuál es el peso equivalente de X en el compuesto \\( X_{2}Y_{3} \\)? (Nota: Y mantiene el mismo estado de oxidación en los dos compuestos)',
      options: [
        'a) 25',
        'b) 20',
        'c) 30',
        'd) 35'
      ],
      answer: 'a'
    },

        // --- ESTADÍSTICA ---
    {
      id: 61,
      block: 'ESTADÍSTICA',
      text: 'En un estudio realizado a aspirantes universitarios se registra el <strong>tipo de institución educativa de procedencia</strong> de cada estudiante: fiscal, fiscomisional, municipal o particular.<br><br>¿Cómo se clasifica esta variable?',
      options: [
        'a) Cualitativa nominal.',
        'b) Cuantitativa discreta.',
        'c) Cuantitativa continua.',
        'd) Cualitativa ordinal.'
      ],
      answer: 'a'
    },
    {
      id: 62,
      block: 'ESTADÍSTICA',
      text: 'En una prueba de admisión se registra el tiempo que tarda cada aspirante en completar una sección del examen. El instrumento de medición registra el tiempo redondeado al segundo.<br><br>Desde el punto de vista estadístico, la variable tiempo empleado es:',
      options: [
        'a) Cualitativa ordinal.',
        'b) Cuantitativa discreta, porque se registra en segundos enteros.',
        'c) Cuantitativa continua, porque el tiempo puede tomar cualquier valor dentro de un intervalo.',
        'd) Cualitativa nominal, porque permite clasificar a los aspirantes según su rapidez.'
      ],
      answer: 'c'
    },
    {
      id: 63,
      block: 'ESTADÍSTICA',
      text: 'Una universidad desea estimar el número promedio de respuestas correctas obtenido por sus 4800 aspirantes en una prueba diagnóstica. Para realizar el estudio selecciona aleatoriamente a 300 de ellos.<br><br>¿Cuáles son, respectivamente, la población y la muestra?',
      options: [
        'a) Población: las 300 respuestas; muestra: los 4800 aspirantes.',
        'b) Población: los 4800 aspirantes; muestra: los 300 aspirantes seleccionados.',
        'c) Población: los 4800 puntajes; muestra: el promedio de los 300 seleccionados.',
        'd) Población: los 300 aspirantes; muestra: sus respuestas correctas.'
      ],
      answer: 'b'
    },
    {
      id: 64,
      block: 'ESTADÍSTICA',
      text: 'Una universidad desea conocer la opinión de todos sus aspirantes acerca de la dificultad de una prueba. Para ello encuesta únicamente a los 50 aspirantes que obtuvieron los puntajes más altos.<br><br>¿Cuál de las siguientes afirmaciones es correcta?',
      options: [
        'a) Los 50 aspirantes constituyen la población porque fueron efectivamente encuestados.',
        'b) Los 50 aspirantes constituyen una muestra aleatoria de todos los participantes.',
        'c) Los 50 aspirantes constituyen una muestra, pero su selección puede no ser representativa de todos los aspirantes.',
        'd) No existe muestra porque todos los estudiantes rindieron la misma prueba.'
      ],
      answer: 'c'
    },
    {
      id: 65,
      block: 'ESTADÍSTICA',
      text: 'Los resultados obtenidos por 30 aspirantes se resumen en la siguiente tabla:<br><br><table border="1" cellpadding="6" style="border-collapse: collapse; text-align: center; margin: 0 auto;"><tr><th>Número de respuestas correctas</th><th>Frecuencia</th></tr><tr><td>0-9</td><td>4</td></tr><tr><td>10-19</td><td>6</td></tr><tr><td>20-29</td><td>10</td></tr><tr><td>30-39</td><td>8</td></tr><tr><td>40-49</td><td>2</td></tr></table><br>¿Cuál es la frecuencia relativa acumulada de los aspirantes que obtuvieron hasta 29 respuestas correctas?',
      options: [
        'a) 0,333',
        'b) 0,533',
        'c) 0,933',
        'd) 0,667'
      ],
      answer: 'd'
    },
    {
      id: 66,
      block: 'ESTADÍSTICA',
      text: 'Una variable cuantitativa continua se representa mediante un histograma. Las clases y sus frecuencias son:<br><br><table border="1" cellpadding="6" style="border-collapse: collapse; text-align: center; margin: 0 auto;"><tr><th>Intervalo</th><th>Frecuencia</th></tr><tr><td>[0,10)</td><td>10</td></tr><tr><td>[10,20)</td><td>20</td></tr><tr><td>[20,40)</td><td>30</td></tr><tr><td>[40,50)</td><td>10</td></tr></table><br>Como los intervalos no tienen todos la misma amplitud, el histograma se construye de modo que el área de cada barra sea proporcional a su frecuencia.<br><br>¿Cuál intervalo debe tener la barra de mayor altura?',
      options: [
        'a) [0,10)',
        'b) [10,20)',
        'c) [20,40)',
        'd) [40,50)'
      ],
      answer: 'b'
    },
    {
      id: 67,
      block: 'ESTADÍSTICA',
      text: 'En una distribución de datos aparece un valor extremadamente alto respecto de los demás. ¿Cuál afirmación es correcta?',
      options: [
        'a) La media y la mediana necesariamente cambian en exactamente la misma cantidad.',
        'b) La mediana siempre aumenta más que la media cuando aparece un valor extremo alto.',
        'c) La media suele ser más sensible al valor extremo que la mediana.',
        'd) El valor extremo modifica la moda, pero no puede modificar la media.'
      ],
      answer: 'c'
    },
    {
      id: 68,
      block: 'ESTADÍSTICA',
      text: 'Los siguientes puntajes ya están ordenados:<br><br>42, 50, 55, 60, 64, 68, 72, 75, 80, 84, 90, 96.<br><br>Para esta pregunta, se define el tercer cuartil \\(Q_3\\) como la mediana de la mitad superior de los datos.<br><br>¿Cuáles son, respectivamente, la mediana y el tercer cuartil \\(Q_3\\)?',
      options: [
        'a) 70 y 82',
        'b) 68 y 80',
        'c) 70 y 80',
        'd) 72 y 84'
      ],
      answer: 'a'
    },
    {
      id: 69,
      block: 'ESTADÍSTICA',
      text: 'Dos grupos de estudiantes obtienen exactamente la misma media en una prueba, pero el grupo A presenta una desviación estándar considerablemente mayor que el grupo B.<br><br>¿Qué puede concluirse correctamente?',
      options: [
        'a) El grupo A necesariamente obtuvo una media incorrectamente calculada.',
        'b) Los estudiantes del grupo A obtuvieron, en promedio, puntajes mayores que los del grupo B.',
        'c) Los puntajes del grupo A presentan mayor variabilidad alrededor de su media que los del grupo B.',
        'd) El grupo A necesariamente contiene más estudiantes que el grupo B.'
      ],
      answer: 'c'
    },
    {
      id: 70,
      block: 'ESTADÍSTICA',
      text: 'Los puntajes de una población tienen varianza \\(\\sigma_X^2=9\\). Cada puntaje \\(X\\) se transforma mediante \\(Y=2X-5\\). ¿Cuál es la varianza de los nuevos puntajes \\(Y\\)?',
      options: [
        'a) 9',
        'b) 14',
        'c) 18',
        'd) 36'
      ],
      answer: 'd'
    },
    {
      id: 71,
      block: 'ESTADÍSTICA',
      text: 'Se lanzan simultáneamente dos dados equilibrados de seis caras. ¿Cuál es la probabilidad de que la suma de los números obtenidos sea 8?',
      options: [
        'a) \\(\\frac{1}{6}\\)',
        'b) \\(\\frac{5}{36}\\)',
        'c) \\(\\frac{1}{9}\\)',
        'd) \\(\\frac{1}{4}\\)'
      ],
      answer: 'b'
    },
    {
      id: 72,
      block: 'ESTADÍSTICA',
      text: 'De 80 aspirantes:<br><br>• 50 aprobaron Matemáticas;<br>• 44 aprobaron Lenguaje;<br>• 30 aprobaron ambas asignaturas.<br><br>Si se selecciona al azar un aspirante sabiendo que aprobó Lenguaje, ¿cuál es la probabilidad de que también haya aprobado Matemáticas?',
      options: [
        'a) \\(\\frac{3}{8}\\)',
        'b) \\(\\frac{15}{22}\\)',
        'c) \\(\\frac{5}{8}\\)',
        'd) \\(\\frac{3}{4}\\)'
      ],
      answer: 'b'
    },
    {
      id: 73,
      block: 'ESTADÍSTICA',
      text: 'Una cafetería registró el número de desayunos vendidos durante cinco meses consecutivos.<br><br><img src="imagenes/estadistica_q73.jpg" alt="Desayunos vendidos por mes" style="width: 60%; max-width: 700px; height: auto; display: block; margin: 10px auto;"><br>¿Entre qué dos meses consecutivos se produjo el mayor aumento porcentual en el número de desayunos vendidos?',
      options: [
        'a) De enero a febrero.',
        'b) De febrero a marzo.',
        'c) De marzo a abril.',
        'd) De abril a mayo.'
      ],
      answer: 'c'
    },
    {
      id: 74,
      block: 'ESTADÍSTICA',
      text: 'Durante una jornada, una tienda registró la siguiente información:<br><br>• Durante la mañana, 20 clientes realizaron compras con un gasto promedio de 18 dólares.<br>• Durante la tarde, 30 clientes realizaron compras con un gasto promedio de 24 dólares.<br><br>¿Cuál fue el gasto promedio por cliente considerando toda la jornada?',
      options: [
        'a) 21,60 dólares.',
        'b) 21,00 dólares.',
        'c) 22,00 dólares.',
        'd) 20,40 dólares.'
      ],
      answer: 'a'
    },
    {
      id: 75,
      block: 'ESTADÍSTICA',
      text: 'En una tienda hay 12 dispositivos de un determinado producto: 5 corresponden al modelo A y 7 al modelo B. Para una exhibición se seleccionan al azar dos dispositivos, uno después del otro, sin devolver el primero antes de seleccionar el segundo.<br><br>¿Cuál es la probabilidad de que ambos dispositivos seleccionados sean del modelo A?',
      options: [
        'a) \\(\\frac{25}{144}\\)',
        'b) \\(\\frac{5}{12}\\)',
        'c) \\(\\frac{10}{33}\\)',
        'd) \\(\\frac{5}{33}\\)'
      ],
      answer: 'd'
    },

    // --- LENGUAJE Y COMUNICACIÓN ---
        // --- LENGUAJE Y COMUNICACIÓN ---
    {
      id: 76,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Lea el siguiente texto:<br><br>“Durante tres meses, un grupo de estudiantes registró diariamente la cantidad de residuos producidos en su colegio. Después de analizar los datos, colocaron recipientes diferenciados para papel, plástico y residuos orgánicos. Al finalizar el proyecto, la cantidad de residuos enviados al depósito común se redujo en un 30 %”.<br><br>De acuerdo con la información explícita del texto, ¿qué acción realizaron los estudiantes después de analizar los datos?',
      options: [
        'a) Disminuyeron en un 30 % el consumo de productos.',
        'b) Instalaron recipientes para separar diferentes tipos de residuos.',
        'c) Trasladaron los residuos a otro establecimiento educativo.',
        'd) Suspendieron durante tres meses el uso de materiales plásticos.'
      ],
      answer: 'b'
    },
    {
      id: 77,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Lea el siguiente texto:<br><br>Cuando Elena llegó a la biblioteca, encontró todas las mesas ocupadas. Miró su reloj, recorrió dos veces la sala y finalmente se sentó en las escaleras con su cuaderno abierto. A los pocos minutos comenzó a repasar sus apuntes.<br><br>¿Qué puede inferirse razonablemente del comportamiento de Elena?',
      options: [
        'a) Había acudido principalmente a conversar con otros estudiantes.',
        'b) Había recibido la orden de permanecer en las escaleras.',
        'c) Necesitaba estudiar y decidió hacerlo, aunque no encontró una mesa disponible.',
        'd) Prefería estudiar en las escaleras antes que hacerlo en una mesa.'
      ],
      answer: 'c'
    },
    {
      id: 78,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Lea el siguiente párrafo:<br><br>Dormir adecuadamente favorece diversos procesos necesarios para el aprendizaje. Durante el sueño se consolidan ciertos contenidos adquiridos durante el día. Además, un descanso suficiente contribuye a mantener la atención durante las actividades académicas. Por estas razones, reducir sistemáticamente las horas de sueño puede perjudicar el rendimiento de un estudiante.<br><br>¿Cuál expresa mejor la idea principal del texto?',
      options: [
        'a) Durante el sueño se consolidan algunos contenidos aprendidos.',
        'b) Los estudiantes realizan numerosas actividades durante el día.',
        'c) La atención es el único proceso cognitivo relacionado con el rendimiento académico.',
        'd) El descanso adecuado favorece procesos relacionados con el aprendizaje y el rendimiento académico.'
      ],
      answer: 'd'
    },
    {
      id: 79,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Observe el siguiente fragmento:<br><br>Los estudiantes prepararon una exposición sobre contaminación ambiental. Por esta razón, investigaron en fuentes académicas, seleccionaron los datos más relevantes y organizaron la información antes de elaborar las diapositivas.<br><br>¿Qué cualidad de la redacción se evidencia principalmente en la relación lógica entre las ideas?',
      options: [
        'a) Coherencia',
        'b) Ambigüedad',
        'c) Redundancia',
        'd) Digresión'
      ],
      answer: 'a'
    },
    {
      id: 80,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Seleccione la oración cuya puntuación es correcta:',
      options: [
        'a) Para realizar el experimento necesitamos: agua, sal, dos vasos y una balanza.',
        'b) Para realizar el experimento, necesitamos agua, sal, dos vasos y una balanza.',
        'c) Para realizar, el experimento necesitamos agua sal, dos vasos y una balanza.',
        'd) Para realizar el experimento necesitamos agua; sal; dos vasos; y una balanza.'
      ],
      answer: 'b'
    },
    {
      id: 81,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Lea el fragmento:<br><br>El agua hierve cuando su presión de vapor iguala la presión que actúa sobre su superficie. Por ello, la temperatura de ebullición no es exactamente la misma en todos los lugares: disminuye cuando disminuye la presión atmosférica.<br><br>Según su finalidad predominante, ¿qué tipo de texto representa el fragmento?',
      options: [
        'a) Narrativo',
        'b) Instructivo',
        'c) Dialogado',
        'd) Expositivo'
      ],
      answer: 'd'
    },
    {
      id: 82,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Una estudiante termina el primer borrador de un ensayo argumentativo. Antes de entregarlo desea realizar una revisión global del contenido.<br><br>¿Cuál debería ser su primera acción?',
      options: [
        'a) Comprobar si la tesis, los argumentos y la conclusión mantienen coherencia entre sí.',
        'b) Cambiar inmediatamente el tipo de letra y el tamaño de los títulos.',
        'c) Publicar el texto y corregir posteriormente los posibles errores.',
        'd) Sustituir todas las palabras repetidas, aunque algunas sean términos necesarios.'
      ],
      answer: 'a'
    },
    {
      id: 83,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Seleccione la opción escrita correctamente según las normas ortográficas académicas:',
      options: [
        'a) La Organización Mundial de la Salud (OMS) publicó el informe.',
        'b) La organización Mundial de la salud (O.M.S.) publicó el informe.',
        'c) La Organización mundial de la Salud (oms) publicó el informe.',
        'd) La Organización Mundial De La Salud (OMS) publicó el informe.'
      ],
      answer: 'a'
    },
    {
      id: 84,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Seleccione la oración escrita correctamente:',
      options: [
        'a) Participaron veinte y un estudiantes en la actividad.',
        'b) Participaron veintiún estudiantes en la actividad.',
        'c) Participaron veintiuno estudiantes en la actividad.',
        'd) Participaron veintiúnos estudiantes en la actividad.'
      ],
      answer: 'b'
    },
    {
      id: 85,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'En las expresiones «El vello de su brazo» y «Observamos un bello paisaje», las palabras vello y bello son:',
      options: [
        'a) Homógrafas',
        'b) Polisémicas',
        'c) Homófonas',
        'd) Sinónimas'
      ],
      answer: 'c'
    },
    {
      id: 86,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Seleccione la oración correctamente escrita:',
      options: [
        'a) Aun no se quién entregará el informe mañana.',
        'b) Aún no sé quien entregará el informe mañana.',
        'c) Aún no sé quién entregará el informe mañana.',
        'd) Aun no sé quién entregara el informe mañana.'
      ],
      answer: 'c'
    },
    {
      id: 87,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Durante una exposición, el orador observa que varios asistentes muestran confusión. Decide explicar nuevamente el concepto mediante un ejemplo y luego pregunta si ha quedado claro.<br><br>¿Qué componente del proceso comunicativo está utilizando principalmente para ajustar su mensaje?',
      options: [
        'a) Retroalimentación',
        'b) Canal',
        'c) Código',
        'd) Referente'
      ],
      answer: 'a'
    },
    {
      id: 88,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Un estudiante prepara cuidadosamente su exposición, domina el contenido y utiliza únicamente una tarjeta con ideas clave. Durante la presentación adapta sus palabras a las reacciones del público sin leer un texto completo.<br><br>¿Qué método de presentación está utilizando?',
      options: [
        'a) Lectura de manuscrito',
        'b) Memorización literal',
        'c) Presentación extemporánea',
        'd) Improvisación absoluta'
      ],
      answer: 'c'
    },
    {
      id: 89,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: '¿Cuál de las siguientes oraciones presenta una ambigüedad estructural?',
      options: [
        'a) El profesor explicó detalladamente el ejercicio de álgebra.',
        'b) María observó al estudiante con los binoculares.',
        'c) Los investigadores publicaron los resultados del estudio.',
        'd) La directora entregó los certificados esta mañana.'
      ],
      answer: 'b'
    },
    {
      id: 90,
      block: 'LENGUAJE Y COMUNICACIÓN',
      text: 'Seleccione la alternativa que mantiene una relación análoga a:<br><br><strong>TERMÓMETRO : TEMPERATURA</strong>',
      options: [
        'a) Regla : dibujo',
        'b) Brújula : camino',
        'c) Microscopio : célula',
        'd) Balanza : masa'
      ],
      answer: 'd'
    }
];

// Variables globales
let currentQuestionIndex = 0;
let timerInterval;
const totalTime = 110 * 60; // 24 minutos
let timeRemaining = totalTime;
let userAnswers = {};
let flaggedQuestions = new Set();
let isQuizSubmitted = false;
let isQuizActive = false;

function startQuiz() {
    const email = window.currentUser ? window.currentUser.email : null;
    if (!email) {
        alert("Error: No se ha podido identificar al usuario. Por favor, inicie sesión de nuevo.");
        return;
    }

    const isAdmin = email === "sebastian.neto@593teveoenlau.ec";
    let attempts = localStorage.getItem(`attempts_${email}`) || 0;
    
    if (!isAdmin && attempts >= 5) {
      alert("Ya alcanzaste el límite de 5 intentos. Se cerrará tu sesión.");
      logoutAndReload(); 
      return;
    }

    if (typeof registerAttempt === 'function') {
        registerAttempt();
    } else {
        console.error("La función registerAttempt no está definida.");
        return;
    }

    isQuizActive = true;
    currentQuestionIndex = 0;
    timeRemaining = totalTime;
    userAnswers = {};
    flaggedQuestions.clear();
    isQuizSubmitted = false;
    document.getElementById('intro-page-container').style.display = 'none';
    document.getElementById('quiz-page').style.display = 'flex';
    renderQuiz();
    startTimer();
    saveProgress();
}

function renderQuiz() {
    renderNavigation();
    renderQuestion(currentQuestionIndex);
    if (window.MathJax) {
        window.MathJax.typeset();
    }
}

function renderNavigation() {
    // Limpiamos los contenedores nuevos
    document.getElementById('matematicas-nav-buttons').innerHTML = '';
    document.getElementById('fisica-nav-buttons').innerHTML = '';
    document.getElementById('quimica-nav-buttons').innerHTML = '';
    document.getElementById('estadistica-nav-buttons').innerHTML = '';
    document.getElementById('lenguaje-nav-buttons').innerHTML = '';

    questions.forEach((q, index) => {
        const button = document.createElement('button');
        button.textContent = q.id;
        button.onclick = () => {
            renderQuestion(index);
            saveProgress(); 
        };
        
        // Asignamos el botón al contenedor correcto según el bloque
        let blockContainerId = '';
        if (q.block === 'MATEMÁTICAS') blockContainerId = 'matematicas-nav-buttons';
        else if (q.block === 'FÍSICA') blockContainerId = 'fisica-nav-buttons';
        else if (q.block === 'QUÍMICA') blockContainerId = 'quimica-nav-buttons';
        else if (q.block === 'ESTADÍSTICA') blockContainerId = 'estadistica-nav-buttons';
        else if (q.block === 'LENGUAJE Y COMUNICACIÓN') blockContainerId = 'lenguaje-nav-buttons';

        if (userAnswers[q.id]) button.classList.add('answered');
        if (flaggedQuestions.has(q.id)) button.classList.add('flagged');
        if (index === currentQuestionIndex) button.classList.add('active');
        
        if (blockContainerId) {
            document.getElementById(blockContainerId).appendChild(button);
        }
    });
}
function renderQuestion(index) {
    currentQuestionIndex = index;
    const container = document.getElementById('question-container');
    container.innerHTML = '';
    const q = questions[index];
    document.getElementById('section-title').textContent = q.block;
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question active';
    
    let html = `<h3>Pregunta ${q.id}.</h3><p>${q.text.replace(/\n/g, '<br>')}</p>`;
    
    if (q.image) {
        const style = q.imageStyle || '';
        html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
    }
    
    if (q.textAfterImage) {
        html += `<p>${q.textAfterImage.replace(/\n/g, '<br>')}</p>`;
    }

    html += '<div class="options">';
    if (q.optionImages) {
        const containerClass = q.id === 12 ? 'image-options-container-vertical' : 'image-options-container';
        html += `<div class="${containerClass}">`;
        q.options.forEach((option, i) => {
            const optionValue = String.fromCharCode(97 + i);
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label class="image-option-label">
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    <span>${option}</span>
                    <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                </label>
            `;
        });
        html += `</div>`;
    } else {
        q.options.forEach((option, i) => {
            const optionValue = option.charAt(0).toLowerCase();
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label>
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    ${option}
                </label>
            `;
        });
    }
    html += '</div>';
    questionDiv.innerHTML = html;
    container.appendChild(questionDiv);
    
    if (window.MathJax) {
        window.MathJax.typesetPromise([questionDiv]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }

    updateNavigationButtons();
}

function handleOptionClick(questionId, element) {
    userAnswers[questionId] = element.value;
    saveProgress(); 
    renderNavigation();
}

function updateNavigationButtons() {
    document.getElementById('next-btn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
    document.getElementById('prev-btn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    const flagBtn = document.getElementById('flag-btn');
    if (flaggedQuestions.has(questions[currentQuestionIndex].id)) {
        flagBtn.style.backgroundColor = '#ffc107';
    } else {
        flagBtn.style.backgroundColor = '#6c757d';
    }
    renderNavigation();
}

function toggleFlaggedQuestion() {
    const currentId = questions[currentQuestionIndex].id;
    if (flaggedQuestions.has(currentId)) {
        flaggedQuestions.delete(currentId);
    } else {
        flaggedQuestions.add(currentId);
    }
    saveProgress();
    updateNavigationButtons();
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        renderQuestion(currentQuestionIndex + 1);
        saveProgress();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        renderQuestion(currentQuestionIndex - 1);
        saveProgress();
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }
        timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (timeRemaining % 5 === 0) {
            saveProgress();
        }
    }, 1000);
}

function submitQuiz() {
    if (isQuizSubmitted) return; 
    clearInterval(timerInterval);
    isQuizSubmitted = true;
    isQuizActive = false; 
    localStorage.removeItem("quizState"); 
    
    document.getElementById('quiz-page').style.display = 'none';
    document.getElementById('results-page').style.display = 'flex';
    displayResultsPage();
}

function calculateResults() {
    let correctAnswers = 0;
    questions.forEach(q => {
        if (userAnswers[q.id] === q.answer) {
            correctAnswers++;
        }
    });
    return { correctAnswers, totalQuestions: questions.length };
}

function displayResultsPage() {
    const existingAdjustedScore = document.querySelector('.adjusted-score-display');
    if (existingAdjustedScore) {
        existingAdjustedScore.remove();
    }
    const results = calculateResults();
    const resultsScoreEl = document.querySelector('.results-score');
    resultsScoreEl.textContent = `Aciertos: ${results.correctAnswers} / ${results.totalQuestions} (${(results.correctAnswers / results.totalQuestions * 100).toFixed(1)}%)`;
    const baseScore = 425;
    const variableScore = 575;
    const pointsPerAnswer = variableScore / results.totalQuestions;
    const finalScore = Math.round(baseScore + (results.correctAnswers * pointsPerAnswer));
    const adjustedScoreEl = document.createElement('p');
    adjustedScoreEl.className = 'results-score adjusted-score-display';
    adjustedScoreEl.style.marginTop = '15px';
    adjustedScoreEl.style.fontSize = '2.8em';
    adjustedScoreEl.innerHTML = `Puntuación Final: <strong style="color: var(--accent-color);">${finalScore} / 1000</strong>`;
    resultsScoreEl.parentNode.insertBefore(adjustedScoreEl, resultsScoreEl.nextSibling);
    
    sendResultsToEmail(finalScore, results);

    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = '';
    questions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        const isCorrect = userAnswer === q.answer;
        const block = document.createElement('div');
        block.className = 'results-question-block';
        
        let html = `<h4>Pregunta ${q.id}. ${q.block}</h4><p>${q.text.replace(/\n/g, '<br>')}</p>`;
        if (q.image) {
            const style = q.imageStyle || '';
            html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
        }
        if (q.textAfterImage) {
            html += `<p>${q.textAfterImage.replace(/\n/g, '<br>')}</p>`;
        }

        html += '<div class="options">';
        if (q.optionImages) {
            const containerClass = q.id === 12 ? 'image-options-container-vertical' : 'image-options-container';
            html += `<div class="${containerClass}">`;
            q.options.forEach((option, i) => {
                const optionValue = String.fromCharCode(97 + i);
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = 'image-option-label';
                if (isSelected && isCorrect) labelClass += ' correct';
                else if (isSelected && !isCorrect) labelClass += ' incorrect';
                else if (isTheCorrectAnswer) labelClass += ' correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        <span>${option}</span>
                        <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                    </label>`;
            });
            html += `</div>`;
        } else {
            q.options.forEach((option, i) => {
                const optionValue = option.charAt(0).toLowerCase();
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = '';
                if (isSelected && isCorrect) labelClass = 'correct';
                else if (isSelected && !isCorrect) labelClass = 'incorrect';
                else if (isTheCorrectAnswer) labelClass = 'correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        ${option}
                    </label>`;
            });
        }
        html += '</div>';
        if (!isCorrect) {
            html += `<p style="color: red; margin-top: 10px;">Tu respuesta: ${userAnswer ? userAnswer.toUpperCase() : 'Ninguna'}. Respuesta correcta: <strong>${q.answer.toUpperCase()}</strong></p>`;
        } else {
            html += `<p style="color: green; margin-top: 10px;">¡Respuesta correcta!</p>`;
        }
        block.innerHTML = html;
        resultsContent.appendChild(block);
    });

    if (window.MathJax) {
        window.MathJax.typesetPromise([resultsContent]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }
}

function saveProgress() {
    if (!isQuizActive || isQuizSubmitted) return;
    const state = {
        currentQuestionIndex,
        userAnswers,
        timeRemaining,
        flaggedQuestions: Array.from(flaggedQuestions)
    };
    localStorage.setItem("quizState", JSON.stringify(state));
}

function restoreProgress() {
    const savedState = localStorage.getItem("quizState");
    if (savedState) {
        const saved = JSON.parse(savedState);
        isQuizActive = true; 
        document.getElementById('intro-page-container').style.display = 'none';
        document.getElementById('quiz-page').style.display = 'flex';
        currentQuestionIndex = saved.currentQuestionIndex || 0;
        userAnswers = saved.userAnswers || {};
        timeRemaining = saved.timeRemaining || totalTime;
        flaggedQuestions = new Set(saved.flaggedQuestions || []);
        renderQuiz();
        startTimer();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    auth.onAuthStateChanged(user => {
        if (user) {
            window.currentUser = user; 
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-container').style.display = 'block';

            if (localStorage.getItem("quizState")) {
                restoreProgress();
            } else {
                document.getElementById('intro-page-container').style.display = 'flex';
                document.getElementById('quiz-page').style.display = 'none';
                document.getElementById('results-page').style.display = 'none';
            }
        } else {
            window.currentUser = null;
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('app-container').style.display = 'none';
        }
    });
});

window.addEventListener("beforeunload", (e) => {
    if (isQuizActive && !isQuizSubmitted) {
        const confirmationMessage = '¡Atención! Si cierras o recargas la pestaña, tu intento se enviará automáticamente. ¿Estás seguro?';
        e.returnValue = confirmationMessage; 
        return confirmationMessage;
    }
});

window.addEventListener("pagehide", () => {
    if (isQuizActive && !isQuizSubmitted) {
        saveProgress();
    }
});

async function sendResultsToEmail(finalScore, results) {
    const userEmail = window.currentUser ? window.currentUser.email : "Usuario Desconocido";

    let messageBody = `¡Se ha completado un nuevo intento en el simulador!\n\n`;
    messageBody += `Usuario: ${userEmail}\n`;
    messageBody += `Puntuación Final: ${finalScore} / 1000\n`;
    messageBody += `Aciertos: ${results.correctAnswers} / ${results.totalQuestions}\n\n`;
    messageBody += `--- DETALLE DE RESPUESTAS ---\n\n`;

    questions.forEach(q => {
        const userAnswer = userAnswers[q.id] || "No respondida";
        const correctAnswer = q.answer;
        const isCorrect = userAnswer === correctAnswer;
        
        messageBody += `Pregunta ${q.id} (${q.block}):\n`;
        messageBody += `Opción marcada: ${userAnswer.toUpperCase()}\n`;
        messageBody += `Opción correcta: ${correctAnswer.toUpperCase()}\n`;
        messageBody += `Estado: ${isCorrect ? '✅ Correcto' : '❌ Incorrecto'}\n\n`;
    });

    try {
        const response = await fetch("https://formsubmit.co/ajax/sebastianneto84@gmail.com", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: `Resultados Simulador U - ${userEmail} (${finalScore} pts)`,
                usuario: userEmail,
                puntaje: finalScore,
                detalle_completo: messageBody,
                _template: "box", 
                _captcha: "false" 
            })
        });

        if (response.ok) {
            console.log("Resultados enviados exitosamente a sebastianneto84@gmail.com");
        } else {
            console.error("Error al enviar los resultados con FormSubmit.");
        }
    } catch (error) {
        console.error("Error de red al intentar enviar el correo:", error);
    }
}
