// One LaTeX formula per line. Keys are topic IDs.
const t=String.raw;
export const formulas={
radians:t`
\alpha_{\rm rad}=\alpha_{\rm deg}\dfrac{\pi}{180},\qquad
\alpha_{\rm deg}=\alpha_{\rm rad}\dfrac{180}{\pi}
180^\circ=\pi\,\mathrm{rad},\quad360^\circ=2\pi\,\mathrm{rad}
1^\circ=\dfrac{\pi}{180}\,\mathrm{rad},\qquad1\,\mathrm{rad}\approx57{,}3^\circ`,
unit:t`
P=(\cos\alpha,\sin\alpha)
\tan\alpha=\dfrac{y}{x},\quad\cot\alpha=\dfrac{x}{y}
\sec\alpha=\dfrac1{\cos\alpha},\quad\csc\alpha=\dfrac1{\sin\alpha}`,
'special-angles':t`
\begin{array}{c|ccccc}\alpha&0&\pi/6&\pi/4&\pi/3&\pi/2\\\hline\sin\alpha&0&1/2&\sqrt2/2&\sqrt3/2&1\\\cos\alpha&1&\sqrt3/2&\sqrt2/2&1/2&0\\\tan\alpha&0&\sqrt3/3&1&\sqrt3&-\\\cot\alpha&-&\sqrt3&1&\sqrt3/3&0\end{array}
\sin\tfrac{2\pi}{3}=\tfrac{\sqrt3}{2},\quad\cos\tfrac{2\pi}{3}=-\tfrac12
\sin\tfrac{5\pi}{6}=\tfrac12,\quad\cos\tfrac{5\pi}{6}=-\tfrac{\sqrt3}{2}`,
graphs:t`
\sin(x+2\pi)=\sin x,\quad\cos(x+2\pi)=\cos x
\tan(x+\pi)=\tan x,\quad\cot(x+\pi)=\cot x
\sin(-x)=-\sin x,\quad\cos(-x)=\cos x
\tan(-x)=-\tan x,\quad\cot(-x)=-\cot x
D_{\sin}=D_{\cos}=\mathbb R,\qquad E_{\sin}=E_{\cos}=[-1,1]
D_{\tan}=\mathbb R\setminus\{\pi/2+\pi k:k\in\mathbb Z\}
D_{\cot}=\mathbb R\setminus\{\pi k:k\in\mathbb Z\},\qquad E_{\tan}=E_{\cot}=\mathbb R`,
transforms:t`
y=a\,f\bigl(b(x-m)\bigr)+n
A=|a|,\qquad T=\dfrac{T_0}{|b|}\quad(b\ne0)
y=\max\{\sin x,\tfrac12\},\qquad y=\min\{\sin x,\tfrac12\}`,
identity:t`
\sin^2\alpha+\cos^2\alpha=1
\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha},\quad \cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}
\tan\alpha\,\cot\alpha=1
1+\tan^2\alpha=\dfrac1{\cos^2\alpha},\quad 1+\cot^2\alpha=\dfrac1{\sin^2\alpha}`,
shift:t`
\begin{array}{c|cc}u&\sin u&\cos u\\\hline\tfrac\pi2-\alpha&\cos\alpha&\sin\alpha\\\tfrac\pi2+\alpha&\cos\alpha&-\sin\alpha\\\pi-\alpha&\sin\alpha&-\cos\alpha\\\pi+\alpha&-\sin\alpha&-\cos\alpha\\\tfrac{3\pi}{2}-\alpha&-\cos\alpha&-\sin\alpha\\\tfrac{3\pi}{2}+\alpha&-\cos\alpha&\sin\alpha\\2\pi-\alpha&-\sin\alpha&\cos\alpha\\2\pi+\alpha&\sin\alpha&\cos\alpha\end{array}
\tan(\pi-\alpha)=-\tan\alpha,\quad\tan(\tfrac\pi2-\alpha)=\cot\alpha`,
addition:t`
\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta
\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta
\tan(\alpha\pm\beta)=\dfrac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\,\tan\beta}
\cot(\alpha\pm\beta)=\dfrac{\cot\alpha\,\cot\beta\mp1}{\cot\beta\pm\cot\alpha}`,
twice:t`
\sin 2\alpha=2\sin\alpha\cos\alpha
\cos 2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha
\tan 2\alpha=\dfrac{2\tan\alpha}{1-\tan^2\alpha},\qquad \cot 2\alpha=\dfrac{\cot^2\alpha-1}{2\cot\alpha}
\sin^2\tfrac\alpha2=\dfrac{1-\cos\alpha}{2},\quad \cos^2\tfrac\alpha2=\dfrac{1+\cos\alpha}{2}
\sin\tfrac\alpha2=\pm\sqrt{\dfrac{1-\cos\alpha}{2}},\quad \cos\tfrac\alpha2=\pm\sqrt{\dfrac{1+\cos\alpha}{2}}
\tan\tfrac\alpha2=\pm\sqrt{\dfrac{1-\cos\alpha}{1+\cos\alpha}}
\tan\tfrac\alpha2=\dfrac{\sin\alpha}{1+\cos\alpha}=\dfrac{1-\cos\alpha}{\sin\alpha}
\cot\tfrac\alpha2=\pm\sqrt{\dfrac{1+\cos\alpha}{1-\cos\alpha}}
\cot\tfrac\alpha2=\dfrac{1+\cos\alpha}{\sin\alpha}=\dfrac{\sin\alpha}{1-\cos\alpha}`,
products:t`
\sin\alpha+\sin\beta=2\sin\tfrac{\alpha+\beta}{2}\cos\tfrac{\alpha-\beta}{2}
\sin\alpha-\sin\beta=2\cos\tfrac{\alpha+\beta}{2}\sin\tfrac{\alpha-\beta}{2}
\cos\alpha+\cos\beta=2\cos\tfrac{\alpha+\beta}{2}\cos\tfrac{\alpha-\beta}{2}
\cos\alpha-\cos\beta=-2\sin\tfrac{\alpha+\beta}{2}\sin\tfrac{\alpha-\beta}{2}
2\sin\alpha\sin\beta=\cos(\alpha-\beta)-\cos(\alpha+\beta)
2\cos\alpha\cos\beta=\cos(\alpha-\beta)+\cos(\alpha+\beta)
2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)
2\cos\alpha\sin\beta=\sin(\alpha+\beta)-\sin(\alpha-\beta)`,
'tangent-products':t`
\tan\alpha\pm\tan\beta=\dfrac{\sin(\alpha\pm\beta)}{\cos\alpha\cos\beta}
\cot\alpha+\cot\beta=\dfrac{\sin(\alpha+\beta)}{\sin\alpha\sin\beta}
\cot\alpha-\cot\beta=\dfrac{\sin(\beta-\alpha)}{\sin\alpha\sin\beta}
1\mp\tan\alpha\tan\beta=\dfrac{\cos(\alpha\pm\beta)}{\cos\alpha\cos\beta}
\cot\alpha\cot\beta\mp1=\dfrac{\cos(\alpha\pm\beta)}{\sin\alpha\sin\beta}
\tan\alpha\tan\beta=\dfrac{\cos(\alpha-\beta)-\cos(\alpha+\beta)}{\cos(\alpha-\beta)+\cos(\alpha+\beta)}
\cot\alpha\cot\beta=\dfrac{\cos(\alpha-\beta)+\cos(\alpha+\beta)}{\cos(\alpha-\beta)-\cos(\alpha+\beta)}`,
similar:t`
\triangle ABC\sim\triangle A_1B_1C_1
\dfrac{AB}{A_1B_1}=\dfrac{BC}{B_1C_1}=\dfrac{CA}{C_1A_1}=k
\dfrac{P}{P_1}=\dfrac{h}{h_1}=\dfrac{m}{m_1}=k,\qquad\dfrac{S}{S_1}=k^2`,
'right-triangle':t`
a^2+b^2=c^2
\sin\alpha=\dfrac ac,\quad\cos\alpha=\dfrac bc,\quad\tan\alpha=\dfrac ab,\quad\cot\alpha=\dfrac ba
a^2=cp,\qquad b^2=cq,\qquad h^2=pq,\qquad h=\dfrac{ab}{c}
p+q=c,\qquad R=\dfrac c2`,
cosines:t`
c^2=a^2+b^2-2ab\cos\gamma
a^2=b^2+c^2-2bc\cos\alpha,\quad b^2=a^2+c^2-2ac\cos\beta
\cos\gamma=\dfrac{a^2+b^2-c^2}{2ab}
c^2=(a-b)^2+2ab(1-\cos\gamma)`,
sines:t`
\dfrac a{\sin\alpha}=\dfrac b{\sin\beta}=\dfrac c{\sin\gamma}=2R
a=2R\sin\alpha,\quad b=2R\sin\beta,\quad c=2R\sin\gamma`,
area:t`
S=\dfrac{ah_a}{2}=\dfrac{ab\sin\gamma}{2}
p=\dfrac{a+b+c}{2},\qquad S=\sqrt{p(p-a)(p-b)(p-c)}
S=pr,\qquad S=\dfrac{abc}{4R}
r=\dfrac Sp,\qquad R=\dfrac{abc}{4S},\qquad S_{\text{равност.}}=\dfrac{a^2\sqrt3}{4}`,
segments:t`
AD\text{ — биссектриса}\quad\Longrightarrow\quad\dfrac{BD}{DC}=\dfrac{AB}{AC}
AM\text{ — медиана}\quad\Longrightarrow\quad S_{ABM}=S_{ACM}=\dfrac{S_{ABC}}2
\dfrac{AG}{GM}=2,\qquad m_a=\dfrac12\sqrt{2b^2+2c^2-a^2}
S_{ABG}=S_{BCG}=S_{CAG}=\dfrac{S_{ABC}}3
S=\dfrac23m_a m_b\sin\varphi`,
arcs:t`
C=2\pi R,\qquad S_{\text{круга}}=\pi R^2
L=\dfrac{\pi R}{180^\circ}\alpha=R\theta
S_{\text{сектора}}=\dfrac{\pi R^2}{360^\circ}\alpha=\dfrac{R^2\theta}{2}=\dfrac{RL}{2}`,
angles:t`
\angle AOB=\overset{\frown}{AB},\qquad\angle ACB=\dfrac{\overset{\frown}{AB}}2
\angle TCB=\dfrac{\overset{\frown}{CB}}2\quad\text{(касательная и хорда)}
\angle APB=\dfrac{\overset{\frown}{AB}+\overset{\frown}{CD}}2\quad\text{(хорды внутри)}
\angle APC=\dfrac{\overset{\frown}{AC}-\overset{\frown}{BD}}2\quad\text{(секущие извне)}`,
power:t`
PA\cdot PB=PC\cdot PD
PT^2=PA\cdot PB,\qquad PT_1=PT_2
R^2=OP^2-PT^2\quad(P\text{ вне окружности})`,
polygon:t`
a=2R\sin\dfrac{180^\circ}{n}=2r\tan\dfrac{180^\circ}{n}
r=R\cos\dfrac{180^\circ}{n},\qquad P=na,\qquad S=\dfrac{Pr}2
S=\dfrac{nR^2}{2}\sin\dfrac{360^\circ}{n}`,
quadrilaterals:t`
\angle A+\angle C=\angle B+\angle D=180^\circ
AB+CD=BC+DA
S=pr\quad\text{для описанного четырёхугольника}`,
coords:t`
\overrightarrow{AB}=(x_B-x_A,\;y_B-y_A)
|\vec v|=\sqrt{v_x^2+v_y^2}
d(A,B)=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}
\vec0=(0,0),\qquad-\vec v=(-v_x,-v_y),\qquad\vec v=v_x\vec i+v_y\vec j`,
operations:t`
\vec u+\vec v=(u_x+v_x,\;u_y+v_y),\quad\vec u-\vec v=(u_x-v_x,\;u_y-v_y)
k\vec u=(ku_x,ku_y),\qquad |k\vec u|=|k|\,|\vec u|
\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}
\vec u-\vec v=\vec u+(-\vec v),\qquad k(\vec u+\vec v)=k\vec u+k\vec v
\vec u\parallel\vec v\quad\Longleftrightarrow\quad u_xv_y-u_yv_x=0\quad(\vec u,\vec v\ne\vec0)`,
dot:t`
\vec u\cdot\vec v=u_xv_x+u_yv_y=|\vec u|\,|\vec v|\cos\alpha
\cos\alpha=\dfrac{u_xv_x+u_yv_y}{\sqrt{u_x^2+u_y^2}\sqrt{v_x^2+v_y^2}}
\vec u\cdot\vec v=0\quad\Longleftrightarrow\quad\vec u\perp\vec v\quad(\vec u,\vec v\ne\vec0)
\vec u\cdot\vec u=|\vec u|^2
\vec u\cdot\vec v=\vec v\cdot\vec u,\qquad\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w`,
lines:t`
ax+by+c=0,\qquad\vec n=(a,b),\quad\vec d=(-b,a)
y=kx+m,\qquad k=-\dfrac ab,\quad m=-\dfrac cb\quad(b\ne0)
(x,y)=(x_0,y_0)+t(d_x,d_y)
\dfrac{x-x_0}{d_x}=\dfrac{y-y_0}{d_y}\quad(d_xd_y\ne0)
(x_2-x_1)(y-y_1)=(y_2-y_1)(x-x_1)
\dfrac xp+\dfrac yq=1\quad(pq\ne0)
k_1=k_2\quad\text{(параллельные)},\qquad k_1k_2=-1\quad\text{(перпендикулярные)}
a_1b_2-a_2b_1=0\quad\text{(параллельные или совпадающие)}
a_1a_2+b_1b_2=0\quad\text{(перпендикулярные)}`,
midpoint:t`
M=\left(\dfrac{x_A+x_B}{2},\dfrac{y_A+y_B}{2}\right)
\overrightarrow{AP}=t\overrightarrow{AB},\qquad t=\dfrac{AP}{AB}\in[0,1]
AP:PB=m:n\;\Longrightarrow\;P=\left(\dfrac{nx_A+mx_B}{m+n},\dfrac{ny_A+my_B}{m+n}\right)`,
arithmetic:t`
a_n=a_1+(n-1)d,\qquad a_{n+1}=a_n+d
a_n=\dfrac{a_{n-1}+a_{n+1}}2
S_n=\dfrac{a_1+a_n}{2}n=\dfrac{2a_1+(n-1)d}{2}n
a_n=S_n-S_{n-1}\quad(S_0=0)`,
geometric:t`
b_{n+1}=qb_n,\qquad b_n=b_1q^{n-1}
q=\dfrac{b_{n+1}}{b_n}\quad(b_n\ne0)
b_n^2=b_{n-1}b_{n+1}
S_n=b_1\dfrac{1-q^n}{1-q}\;(q\ne1),\qquad S_n=nb_1\;(q=1)
S_\infty=\dfrac{b_1}{1-q}\quad(|q|<1)`,
'progression-sums':t`
S_n^{\text{арифм.}}=\dfrac{n(a_1+a_n)}{2}
S_n^{\text{арифм.}}=\dfrac{n(2a_1+(n-1)d)}{2}
S_n^{\text{геом.}}=\dfrac{b_1(1-q^n)}{1-q}\quad(q\ne1)
S_n^{\text{геом.}}=nb_1\quad(q=1)`,
'infinite-geometric':t`
S_\infty=b_1+b_1q+b_1q^2+\cdots=\dfrac{b_1}{1-q}\quad(|q|<1)
S_n=\dfrac{b_1(1-q^n)}{1-q},\qquad \lim_{n\to\infty}q^n=0
S_\infty-S_n=\dfrac{b_1q^n}{1-q}`,
recursion:t`
F_1=F_2=1,\qquad F_n=F_{n-1}+F_{n-2}\quad(n\ge3)
a_1=2,\quad a_{n+1}=a_n+3\quad\Longleftrightarrow\quad a_n=2+3(n-1)\quad(n\ge1)`,
interest:t`
r=\dfrac{p}{100},\qquad p\text{ — ставка в процентах}
A_n=A_0(1+nr)\quad\text{простое начисление}
B_n=B_0(1+r)^n\quad\text{сложное начисление}
X_n=X_0(1-r)^n\quad\text{снижение на одинаковый процент}
B_0=\dfrac{B_n}{(1+r)^n},\qquad p=\left(\dfrac{X_1}{X_0}-1\right)\cdot100\quad(X_0\ne0)`,
induction:t`
1+2+\dots+n=\dfrac{n(n+1)}2
\dfrac{k(k+1)}2+(k+1)=\dfrac{(k+1)(k+2)}2
P(1)\text{ и }\bigl(P(k)\Rightarrow P(k+1)\bigr)\;\Longrightarrow\;P(n)\;(n\ge1)`,
numbers:t`
\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R
\mathbb Q=\left\{\dfrac pq:p\in\mathbb Z,\;q\in\mathbb Z\setminus\{0\}\right\}
\mathbb R\setminus\mathbb Q\quad\text{иррациональные числа}`,
venn:t`
A\cup B=\{x:x\in A\text{ или }x\in B\}
A\cap B=\{x:x\in A\text{ и }x\in B\}
|A\cup B|=|A|+|B|-|A\cap B|`,
complement:t`
A\setminus B=\{x:x\in A,\;x\notin B\},\qquad A^{\mathrm c}=U\setminus A
(A\cup B)^{\mathrm c}=A^{\mathrm c}\cap B^{\mathrm c},\quad(A\cap B)^{\mathrm c}=A^{\mathrm c}\cup B^{\mathrm c}
A\cup A^{\mathrm c}=U,\qquad A\cap A^{\mathrm c}=\varnothing`,
count:t`
N=m+n\quad\text{для непересекающихся вариантов}
N=m\cdot n\quad\text{для последовательных шагов}`,
combinatorics:t`
n!=1\cdot2\cdots n,\qquad0!=1
P_n=n!
A_n^k=n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}\quad(1\le k\le n)
C_n^k=\dfrac{A_n^k}{k!}=\dfrac{n!}{k!(n-k)!}\quad(0\le k\le n)
C_n^k=C_n^{n-k},\qquad C_n^0=C_n^n=A_n^0=1
C_n^k+C_n^{k+1}=C_{n+1}^{k+1}\quad(0\le k<n)`,
binomial:t`
\begin{aligned}(a+b)^n &= a^n+C_n^1 a^{n-1}b+\cdots\\ &\quad +C_n^{n-1}ab^{n-1}+b^n\end{aligned}\quad(n\ge3)
\begin{aligned}(a-b)^n &= a^n-C_n^1 a^{n-1}b+\cdots\\ &\quad+(-1)^{n-1}C_n^{n-1}ab^{n-1}+(-1)^n b^n\end{aligned}\quad(n\ge3)
(a+b)^2=a^2+2ab+b^2,\qquad(a-b)^2=a^2-2ab+b^2
C_n^0+C_n^1+\cdots+C_n^n=2^n
C_n^0-C_n^1+\cdots+(-1)^nC_n^n=0\quad(n\ge1)
C_n^k=C_{n-1}^{k-1}+C_{n-1}^k\quad(1\le k<n)`,
outcomes:t`
P(A)=\dfrac mn,\qquad0\le P(A)\le1
P(A)=\dfrac{\mu(g)}{\mu(G)}\quad\text{при равномерном выборе}
P(A^{\mathrm c})=1-P(A),\qquad P(A)+P(A^{\mathrm c})=1
P(\varnothing)=0,\qquad P(\Omega)=1`,
conditional:t`
P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}\quad(P(A)>0)
P(A\cap B)=P(A)\,P(B\mid A)
P(A\cap B)=P(A)\,P(B)\quad\text{для независимых }A,B`,
union:t`
P(A\cup B)=P(A)+P(B)-P(A\cap B)
P(A\cup B)=P(A)+P(B)\quad\text{если }A\cap B=\varnothing`,
};

export const examples = {

radians: ["Переведём 60° в радианы.",t`60\cdot\dfrac{\pi}{180}=\dfrac{\pi}{3}`],
unit: ["При повороте на четверть оборота точка оказывается на положительной полуоси y.",t`\alpha=\dfrac{\pi}{2}\quad\Longrightarrow\quad P=(0,1)`],
'special-angles': ["Угол 120° отражается в 60°. Синус сохраняется, а косинус меняет знак.",t`\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2},\quad\cos120^\circ=-\cos60^\circ=-\dfrac12`],
graphs: ["После полного оборота значение синуса повторяется.",t`\sin\left(\dfrac\pi6+2\pi\right)=\sin\dfrac\pi6=\dfrac12`],
transforms: ["Синусоида сдвинута вправо на половину π и вверх на 1. Её амплитуда равна 2.",t`y=2\sin\left(x-\dfrac{\pi}{2}\right)+1`],
identity: ["Если синус равен 3/5 и угол в первой четверти, берём положительный корень.",t`\cos\alpha=\sqrt{1-\left(\dfrac35\right)^2}=\dfrac45`],
shift: ["Для угла 150° используем дополнительный до 180° острый угол.",t`\cos150^\circ=\cos(180^\circ-30^\circ)=-\dfrac{\sqrt3}{2}`],
addition: ["Разложим 75° на 45° и 30° и подставим табличные значения.",t`\sin75^\circ=\dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2}+\dfrac{\sqrt2}{2}\cdot\dfrac12=\dfrac{\sqrt6+\sqrt2}{4}`],
twice: ["Возьмём 15° как половину табличного угла 30°.",t`\sin^2(15^\circ)=\dfrac{1-\cos30^\circ}{2}=\dfrac{2-\sqrt3}{4}`],
'tangent-products': ["При двух углах по 45° знаменатель равен квадрату косинуса 45°.",t`\tan45^\circ+\tan45^\circ=\dfrac{\sin90^\circ}{\cos^2(45^\circ)}=2`],
products: ["Полусумма углов равна 30°, а косинус полуразности можно записать с положительным аргументом.",t`\sin20^\circ+\sin40^\circ=2\sin30^\circ\cos10^\circ=\cos10^\circ`],
similar: ["Если длины первого треугольника в три раза больше, площади отличаются в девять раз.",t`k=3\quad\Longrightarrow\quad\dfrac{S}{S_1}=3^2=9`],
'right-triangle': ["При катетах 3 и 4 вычислим гипотенузу, затем выразим высоту через площадь.",t`c=\sqrt{3^2+4^2}=5,\qquad h=\dfrac{3\cdot4}{5}=\dfrac{12}{5}`],
cosines: ["Возьмём стороны 4 и 3 и угол между ними 60°. Подставим в формулу для противоположной стороны.",t`c=\sqrt{4^2+3^2-2\cdot4\cdot3\cdot\cos60^\circ}=\sqrt{13}`],
sines: ["Если сторона равна 6, а угол напротив неё — 30°, найдём радиус описанной окружности.",t`R=\dfrac{6}{2\sin30^\circ}=6`],
area: ["Для сторон 3, 4 и 5 полупериметр равен 6. Применим формулу Герона.",t`S=\sqrt{6(6-3)(6-4)(6-5)}=6`],
segments: ["Пусть $AB=6$, $AC=9$, $BC=10$. Биссектриса делит основание на части в отношении 2 к 3.",t`BD=\dfrac{6}{6+9}\cdot 10=4,\qquad DC=10-4=6`],
arcs: ["Радиус 6 и центральный угол 60° дают одну шестую окружности и круга.",t`L=\dfrac{2\pi\cdot6}{6}=2\pi,\qquad S=\dfrac{\pi\cdot6^2}{6}=6\pi`],
angles: ["Вписанный угол, опирающийся на диаметр, видит полуокружность.",t`\angle ACB=\dfrac{180^\circ}{2}=90^\circ`],
power: ["Отрезки секущей от точки P имеют длины 4 и 9. Найдём длину касательной.",t`PT=\sqrt{PA\cdot PB}=\sqrt{4\cdot9}=6`],
polygon: ["Сторона правильного шестиугольника равна радиусу описанной окружности.",t`a=2R\sin\dfrac{180^\circ}{6}=2R\sin30^\circ=R`],
quadrilaterals: ["Если один угол вписанного четырёхугольника равен 72°, найдём противоположный.",t`\angle C=180^\circ-\angle A=180^\circ-72^\circ=108^\circ`],
coords: ["Вычтем координаты точки $A$ из координат точки $B$, затем вычислим длину.",t`\overrightarrow{AB}=(4-1,6-2)=(3,4),\qquad |\overrightarrow{AB}|=\sqrt{3^2+4^2}=5`],
operations: ["Сложим отдельно горизонтальные и вертикальные составляющие.",t`(2,-1)+(3,4)=(2+3,-1+4)=(5,3)`],
dot: ["Произведение двух ненулевых векторов равно нулю, значит, угол прямой.",t`(2,1)\cdot(1,-2)=2\cdot1+1\cdot(-2)=0`],
lines: ["Выразим y из общего уравнения. Коэффициент при x даёт наклон.",t`2x-y+3=0\quad\Longleftrightarrow\quad y=2x+3`],
midpoint: ["Для отрезка между точками (0, 2) и (6, 8) точка деления в отношении 1 к 2 проходит треть пути.",t`P=\left(\dfrac{2\cdot0+1\cdot6}{3},\dfrac{2\cdot2+1\cdot8}{3}\right)=(2,4)`],
arithmetic: ["Найдём сумму первых четырёх членов $2,5,8,11$ по первому и последнему.",t`S_4=4\cdot\dfrac{2+11}{2}=26`],
geometric: ["Первые три члена равны 2, 6 и 18. Знаменатель прогрессии равен 3.",t`S_3=2\cdot\dfrac{1-3^3}{1-3}=26`],
'progression-sums': ["Сравним сумму четырёх членов $2,5,8,11$ с суммой четырёх членов $2,4,8,16$.",t`\begin{aligned} S_4^{\text{арифм.}}&=\dfrac{4(2+11)}2=26\\ S_4^{\text{геом.}}&=\dfrac{2(1-2^4)}{1-2}=30\end{aligned}`],
'infinite-geometric': ["Начнём с единицы и будем уменьшать каждый следующий член вдвое. Три члена дают 1,75, а вся бесконечная сумма равна 2.",t`1+\dfrac12+\dfrac14+\dfrac18+\cdots=\dfrac{1}{1-\frac12}=2`],
recursion: ["Начните с $F_1=F_2=1$. Вычислите три следующих члена по порядку, каждый раз используя два уже найденных.",t`\begin{aligned}F_3&=F_2+F_1=1+1=2\\ F_4&=F_3+F_2=2+1=3\\ F_5&=F_4+F_3=3+2=5\end{aligned}`],
induction: ["Проверим формулу на первых четырёх натуральных числах.",t`1+2+3+4=\dfrac{4\cdot5}{2}=10`],
interest: ["Начальная сумма 1000. При ставке 10% за период сравним два вида начисления. В третьем расчёте значение, наоборот, дважды снижается на 10% от текущего.",t`\begin{aligned} A_2&=1000(1+2\cdot0{,}1)=1200\\ B_2&=1000(1+0{,}1)^2=1210\\ X_2&=1000(1-0{,}1)^2=810\end{aligned}`],
numbers: ["Отрицательное целое и рациональная дробь входят в действительные числа. Корень из двух иррационален.",t`-3\in\mathbb Z,\qquad\dfrac23\in\mathbb Q,\qquad\sqrt2\in\mathbb R\setminus\mathbb Q`],
venn: ["Пусть A содержит числа 1 и 2, а B содержит 2 и 3. Число 2 встречается в обоих.",t`A\cup B=\{1,2,3\},\qquad A\cap B=\{2\}`],
complement: ["Пусть U содержит числа от 1 до 4, а A состоит из 1 и 4.",t`A^{\mathrm c}=U\setminus A=\{2,3\}`],
count: ["С каждой из трёх футболок можно надеть каждую из двух пар брюк.",t`N=3\cdot2=6`],
combinatorics: ["Из маркированных карточек А, Б, В, Г, Д нужно составить ряд из всех пяти, упорядочить пару или выбрать пару без учёта порядка.",t`\begin{aligned}P_5&=5!=120\\ A_5^2&=5\cdot4=20\\ C_5^2&=\dfrac{5\cdot4}{2!}=10\end{aligned}`],
binomial: ["Коэффициенты при степени $n=3$ равны $C_3^0,C_3^1,C_3^2,C_3^3$. Подставим их по порядку.",t`(a+b)^3=a^3+3a^2b+3ab^2+b^3`],
outcomes: ["На честном кубике только две грани показывают число строго больше четырёх.",t`P(A)=\dfrac26=\dfrac13`],
conditional: ["В мешке 3 красных и 2 синих шара. После первого красного без возвращения осталось 2 красных из 4 шаров.",t`P(B\mid A)=\dfrac24=\dfrac12`],
union: ["На кубике три чётных исхода и два исхода больше четырёх. Шестёрка входит в обе группы.",t`P(A\cup B)=\dfrac36+\dfrac26-\dfrac16=\dfrac23`],
};
