import esc
from esc import *
VX,VY,VW,VH=-240,-135,1760,990
esc.W0,esc.H0=1280,720
def cam2():
    c=D.cameras.new('c');c.type='ORTHO';c.ortho_scale=VW/100;o=D.objects.new('c',c);C.collection.objects.link(o);o.location=(0,-60*CO,60*SI);o.rotation_euler=(math.pi/2-TH,0,0);c.clip_end=300;C.scene.camera=o
def salon():
    fondoG('#ffffff','#ffffff');Y=pared(508,'#ffe9b8',ray='#ffdf9e');piso(490,Mt('#dfa066'))
    p=aire(640,468,Y);caja((0,Y-.03,p[2]),(80,.1,.72),Mt('#ffc05c'),.03);caja((0,Y-.07,p[2]+.38),(80,.12,.07),Mt(BLA),.02)
    for y in(545,590,650,730,800):p=suelo(0,y);caja((0,p[1],.002),(80,.04,.006),Mt('#c5834a'),.001)
    losa(oval(780,646,350,56),.03,Mt('#62c4b1'));losa(oval(780,646,308,46),.05,Mt('#a9e6d8'))
    with dif('ventana'):
        p=aire(135,222,Y);caja((p[0],Y-.05,p[2]),(1.95,.16,2.25),P(BLA),.06);caja((p[0],Y-.1,p[2]),(1.68,.1,1.98),mat('#9fdcff',.5,0,.55),.01)
        bola((p[0]-.3,Y-.12,p[2]-.72),.5,mat('#86d65c',.8,0,.1),(1,.04,.7));bola((p[0]+.38,Y-.13,p[2]-.68),.44,mat('#6cc74a',.8,0,.1),(1,.04,.85));caja((p[0],Y-.1,p[2]-1.12),(1.9,.24,.26),P(BLA),.03)
        G(o_nube,(p[0]-.38,Y-.2,p[2]+.5),(.5,.1,.5))
        G(lambda:o_sol(False),(p[0]+.48,Y-.2,p[2]+.55),(.42,.1,.42))
        caja((p[0],Y-.2,p[2]),(.09,.08,1.98),P(BLA),.02);caja((p[0],Y-.2,p[2]),(1.7,.08,.09),P(BLA),.02);caja((p[0],Y-.22,p[2]-1.17),(2.2,.5,.13),P(BLA),.04)
    with dif('reloj'):
        p=aire(310,176,Y);cil((p[0],Y-.07,p[2]),.47,.16,P(MOR,.3,.6),(math.pi/2,0,0));cil((p[0],Y-.14,p[2]),.37,.08,Mt(BLA),(math.pi/2,0,0),.01)
        for a in range(12):bola((p[0]+.3*math.cos(a*math.pi/6),Y-.19,p[2]+.3*math.sin(a*math.pi/6)),.032 if a%3==0 else .016,P(OSC),seg=10)
        cap((p[0],Y-.21,p[2]),(p[0],Y-.21,p[2]+.23),.026,P(OSC));cap((p[0],Y-.21,p[2]),(p[0]+.16,Y-.21,p[2]-.09),.03,P(ROJO))
    with dif('pizarra'):
        p=aire(627,225,Y);caja((p[0],Y-.07,p[2]),(4.7,.18,2.42),P(MAD,.5,.3),.07);caja((p[0],Y-.13,p[2]+.02),(4.36,.12,2.06),Mt('#2b7f5c'),.02);caja((p[0],Y-.25,p[2]-1.2),(4.7,.4,.12),P(MADC,.5,.3),.03)
        f=D.fonts.load('/tmp/b3d/f.ttf');T=mat('#eafff4',.95,0,.35)
        for s,x,c in[('A',-1.55,'#ffe27a'),('B',-.85,'#ffb3c4'),('C',-.15,'#9fe0ff')]:
            cu=D.curves.new('l','FONT');cu.font=f;cu.body=s;cu.size=.95;cu.align_x='CENTER';cu.extrude=.02;o=D.objects.new('l',cu);C.collection.objects.link(o);o.location=(p[0]+x,Y-.2,p[2]+.05);o.rotation_euler=(math.pi/2,0,0);cu.materials.append(mat(c,.95,0,.3))
        for i in range(6):cap((p[0]-1.8+i*.34,Y-.2,p[2]-.55),(p[0]-1.62+i*.34,Y-.2,p[2]-.55),.02,T)
        G(lambda:pol(est(.32,.5),.03,mat('#ffe27a',.95,0,.3),b=.005),(p[0]+1.35,Y-.2,p[2]+.38));G(lambda:toro((0,0,0),.24,.025,mat('#ffb3c4',.95,0,.3)),(p[0]+.95,Y-.2,p[2]-.45));G(lambda:pol(coraz(.26),.03,mat('#ff8fa8',.95,0,.3),b=.005),(p[0]+1.65,Y-.2,p[2]-.45))
        cap((p[0]-1,Y-.36,p[2]-1.1),(p[0]-.75,Y-.36,p[2]-1.1),.035,P(BLA));cap((p[0]-.6,Y-.36,p[2]-1.1),(p[0]-.38,Y-.36,p[2]-1.1),.035,P('#ffb3c4'));caja((p[0]+.3,Y-.36,p[2]-1.08),(.45,.16,.13),P('#7a6aa0',.8,0),.03)
    e=suelo(1144,566);yf=e[1]
    Zs=[.12,1.46,2.84]
    with dif('estante'):
        m=P('#b5763f',.5,.3);yb=yf+.75
        caja((e[0],yb,2.15),(2.2,.06,4.3),Mt('#8a5529'),.01)
        for x in(-1.1,1.1):caja((e[0]+x,yf+.38,2.15),(.13,.82,4.3),m,.04)
        for z in(.06,1.4,2.78,4.3):caja((e[0],yf+.38,z),(2.3,.84,.13),m,.04)
    with dif('oso'):G(lambda:oso(None),(e[0]-.5,yf+.3,Zs[2]),1.08)
    with dif('globoT'):
        def gt():
            cil((0,0,.05),.26,.1,P(MAD,.4,.5));cap((0,0,.08),(0,0,.25),.05,P(MAD,.4,.5));bola((0,0,.62),.38,P('#3d9ff5',.2,.9));toro((0,0,.62),.43,.03,P('#ffc21a',.2,.8),(math.pi/2,.4,0))
            for x,z,r,s in[(-.16,.78,.17,(1.2,.3,.8)),(.16,.55,.16,(.9,.3,1.3)),(-.12,.45,.11,(1,.3,1.1)),(.2,.84,.08,(1,.3,.7))]:
                y=-math.sqrt(max(.01,.375**2-x*x-(z-.62)**2));v=Vector((x,y,z-.62));b=bola((x,y*.97,z),r,P('#4fc060',.4,.3),(s[0],.22,s[2]));b.rotation_euler=(v.to_track_quat('-Y','Z').to_euler())
        G(gt,(e[0]+.5,yf+.3,Zs[2]),1.0)
    with dif('carro'):G(lambda:o_carro(ROJO),(e[0]-.48,yf+.25,Zs[1]+.3),1.12)
    with dif('cubos'):
        for x,z,c in[(.3,0,AZU),(.7,0,AMA),(.5,.38,'#43bf5b')]:caja((e[0]+x,yf+.3,Zs[1]+.21+z),(.36,.36,.36),P(c,.35,.5),.05)
    with dif('libros'):
        for i,(k,h) in enumerate([(ROJO,.92),(AZU,1.04),(AMA,.86),('#43bf5b',1.0),(MOR,.9),(NAR,1.02)]):caja((e[0]-.72+i*.285,yf+.35,.12+h/2),(.25,.5,h),P(k,.45,.3),.04);caja((e[0]-.72+i*.285,yf+.095,.12+h*.74),(.15,.01,.08),P(BLA),.003)
    d=suelo(341,640);x,y=d[0],d[1];hd=1.92
    with dif('escritorio'):
        m=P('#b06f38',.5,.3);n=P('#dca062',.5,.3)
        for s in(-1,1):
            caja((x+s*.92,y+.5,hd/2),(.8,1.0,hd),m,.04)
            for z in(.36,.92,1.48):caja((x+s*.92,y-.01,z),(.68,.07,.47),n,.04);bola((x+s*.92,y-.09,z),.06,P('#ffc21a',.2,.8),seg=18)
        caja((x,y+.9,1.2),(1.1,.1,1.3),Mt('#8a5529'),.01);caja((x,y+.48,hd+.05),(2.95,1.25,.13),n,.05)
    hz=hd+.115
    def cua(c,l):caja((0,0,.09),(.72,.52,.16),Mt('#fffdf4'),.02);caja((0,0,.18),(.76,.56,.05),P(c,.4,.4),.02);caja((0,0,.015),(.76,.56,.04),P(c,.4,.4),.015);caja((-.37,0,.1),(.06,.56,.2),P(l,.4,.4),.02);caja((.08,-.02,.21),(.36,.22,.01),Mt(BLA),.004)
    with dif('cuadernoR'):G(lambda:cua(ROJO,'#b52f2f'),(x-.68,y+.35,hz),1.1,(0,0,.12))
    with dif('lapiz'):
        a=Vector((x+.05,y+.1,hz+.07));b=Vector((x+.72,y+.02,hz+.07));cap(a,b,.065,P('#ffc91a',.4,.4));q=(b-a).normalized();cap(a-q*.02,a-q*.1,.068,P('#ff7eb0'));u=cil(b+q*.12,.066,.2,Mt('#ffdcae'),(0,math.pi/2,math.atan2(q.y,q.x)),r2=.012,bis=.001);bola(b+q*.2,.022,P(OSC),seg=10)
    with dif('manzanaV'):G(lambda:o_manz('#8fd63c'),(x+1.12,y+.3,hz+.27),.85)
    with dif('tacho'):
        p=suelo(166,640);g_=P('#3fbf58',.4,.4);cil((p[0],p[1],.4),.28,.8,g_,r2=.36,bis=.02);toro((p[0],p[1],.81),.355,.05,P('#2f9a48',.4,.4),(0,0,0));cil((p[0],p[1],.805),.34,.02,Mt('#1f6b33'))
        for t in(-.6,0,.6):cap((p[0]+.29*math.sin(t),p[1]-.29*math.cos(t),.12),(p[0]+.35*math.sin(t),p[1]-.35*math.cos(t),.68),.02,P('#2f9a48',.4,.4))
    def silla(c,o,s):
        m=P('#dfa55a',.4,.4)
        for a in(-.33,.33):
            for b in(-.28,.28):cap((a,b,.04),(a,b,.86),.05,m)
        caja((0,0,.92),(.88,.78,.13),P(c,.3,.7),.05)
        for b in(-.28,.28):cap((-s*.36,b,.95),(-s*.42,b,1.6),.045,m)
        caja((-s*.43,0,1.82),(.13,.78,.66),P(c,.3,.7),.06)
    with dif('sillaR'):G(lambda:silla(ROJO,'',1),suelo(560,652),1.05,(0,0,.45))
    with dif('sillaA'):G(lambda:silla('#2f7bf0','',-1),suelo(992,652),1.05,(0,0,-.45))
    t=suelo(775,632);H=1.72
    with dif('mesa'):
        m=P('#e3a451',.4,.4)
        for a in(-1.22,1.22):
            for b in(-.0,.9):cap((t[0]+a,t[1]+b,.05),(t[0]+a,t[1]+b,H-.08),.085,m)
        caja((t[0],t[1]+.45,H),(3.05,1.5,.17),P('#f6c274',.35,.5),.07)
    T=H+.085
    with dif('pelota'):p=suelo(712,628);G(o_pelota,(p[0],p[1],.36),1.15)
    with dif('mochila'):
        def mo():
            m=P(NAR,.6,.2);junta([((0,0,.3),(.4,.24,.32),(0,0,0)),((0,0,.62),(.37,.22,.32),(0,0,0))],m,.025,4);junta([((-.12,-.2,.27),(.17,.12,.18),(0,0,0)),((.12,-.2,.27),(.17,.12,.18),(0,0,0))],P('#ffc36b',.6,.2),.02,3);tubo([(-.22,-.31,.33),(0,-.345,.34),(.22,-.31,.33)],.015,P(OSC));tubo([(-.3,-.17,.66),(0,-.245,.7),(.3,-.17,.66)],.016,P(OSC));tubo([(-.13,0,.9),(0,0,1.08),(.13,0,.9)],.04,P('#d9660c'));bola((0,-.24,.6),.04,P(AMA),seg=14)
            for s in(-1,1):bola((s*.38,-.02,.28),.13,P('#ffc36b',.6,.2),(.7,1,1.3),seg=24)
        G(mo,suelo(836,630),.98)
    with dif('libroA'):
        def la():
            for s in(-1,1):caja((s*.27,0,.05),(.56,.62,.03),P('#4f7df0',.4,.4),.01).rotation_euler=(0,-s*.12,0);caja((s*.26,0,.1),(.5,.56,.07),Mt('#fffdf4'),.02).rotation_euler=(0,-s*.14,0);[caja((s*.27,.16-i*.13,.143),(.34,.025,.006),Mt('#8d80ad'),.001).__setattr__('rotation_euler',(0,-s*.14,0)) for i in range(4)]
        G(la,(t[0]-.42,t[1]+.25,T),1.05,(.18,0,0))
    with dif('manzanaR'):G(o_manz,(t[0]+.42,t[1]+.15,T+.28),.92)
    with dif('cuadernoA'):G(lambda:cua(AZU,'#2856b8'),(t[0]+1.03,t[1]+.3,T),.85,(0,0,-.1))
def paisaje(t):
    no=t=='noche';ta=t=='tarde'
    c=dict(dia=['#a6dfe0','#c0ee92','#a5e472','#86d957','#ffe3a4'],tarde=['#e9a9b4','#e6e08a','#cfd96a','#a9cc55','#ffdca6'],noche=['#5a62b8','#4f9aa0','#418b8c','#357a7a','#8f9fd6'])[t]
    hoja={'dia':'#46bd4b','tarde':'#7fb53f','noche':'#2f8a72'}[t]
    lomas([(60,560,5,1.35,8,c[0]),(700,590,5.5,1.55,9,c[0]),(1330,570,5,1.55,8,c[0]),(-60,640,5,1.5,3,c[1]),(1080,650,5.2,1.55,3.4,c[1]),(500,660,4.6,1.35,2.6,c[2])])
    piso(610,Mt(c[3]));lomas([(150,640,5.5,.62,-9.6,c[3]),(1150,640,5.5,.58,-9.6,c[3])])
    # camino
    def cur(q):
        q=[q[0]]+q+[q[-1]];o=[]
        for i in range(1,len(q)-2):
            for j in range(12):
                u=j/12;o.append(tuple(.5*(2*q[i][e]+(q[i+1][e]-q[i-1][e])*u+(2*q[i-1][e]-5*q[i][e]+4*q[i+1][e]-q[i+2][e])*u*u+(3*q[i][e]-q[i-1][e]-3*q[i+1][e]+q[i+2][e])*u**3) for e in(0,1)))
        return o+[q[-1]]
    a=cur([(700,1000),(716,800),(764,710),(850,660),(960,636),(1006,606)]);b=cur([(1036,606),(1030,640),(985,690),(990,780),(1020,1000)])
    losa(a+b,.02,Mt(c[4]))
    p=aire(1012,556,1.0);G(lambda:o_casa('#ff7a59'),p,.78)
    for x,y,k in[(432,560,.95),(470,566,1.2),(868,556,1.0),(905,560,.8)]:G(o_pino,aire(x,y,0.3),k*1.25)
    for x,y,k in[(80,634,1.12),(1204,628,1.0),(-170,650,1.25),(1440,650,1.25)]:G(lambda:o_arbol(True,hoja),(*suelo(x,y)[:2],.0),k)
    for x,y,k in[(178,622,1.5),(1102,618,1.3)]:G(o_pino,suelo(x,y),k)
    for x,y,k in[(-40,640,1.1),(1300,640,1.15),(330,622,.7)]:q=suelo(x,y);G(o_mata,(q[0],q[1],.2),k)
    for i,(x,y) in enumerate([(30,706),(236,690),(470,704),(1066,702),(1170,690),(1262,706),(-120,700),(1390,706),(360,740),(600,760),(1120,770),(100,790),(-60,800),(1330,800)]):fl(x,y,1.0,['#ff6f91',BLA,'#b06af0',NAR][i%4],BLA if i%4==3 else AMA)
    for x,y in[(130,718),(556,716),(1112,722),(-190,730),(1330,716),(290,800),(1230,810),(480,820)]:ps(x,y,1.15)
def sala(c):
    esc.W0,esc.H0=1280,720;fondoG('#ffffff','#ffffff');Y=pared(600,c[0]);piso(580,Mt(c[1]))
    R=random.Random(4)
    for i in range(42):
        x=-220+(i*173)%1740;y=-110+(i*97)%640;G(lambda:pol([est(.2,.52),coraz(.17),ngon(3,.2),ngon(24,.16)][i%4],.05,Mt(c[2]),b=.02),aire(x,y,Y-.02),.8+R.random()*.7,(0,R.random()-.5,0))
def arma2(n):
    limpia();M.clear();REG.clear();cam2()
    if n=='salon':neutro(.62,'#fff8f0');luz((.7,.14,.5),2.25,.22,'#fff0d8');salon()
    elif n.startswith('sala'):neutro(.8,'#f4f7ff');luz((.7,.14,.5),2.2,.3,'#fff6ea');sala({'salaA':('#a9d2ff','#7fb6fa','#bfdeff'),'salaN':('#ffdfae','#f7b56c','#ffebcb')}[n])
    else:
        neutro(dict(dia=.66,tarde=.58,noche=.62)[n],dict(dia='#eaf3ff',tarde='#ffd9d0',noche='#7f8cff')[n]);luz(dict(dia=(.75,.12,.5),tarde=(.95,.2,.8),noche=(.7,.1,-.4))[n],dict(dia=2.4,tarde=2.5,noche=1.7)[n],.2,dict(dia='#fff0d8',tarde='#ffc68f',noche='#aebcff')[n]);paisaje(n)
    r=dict(REG);return r
if __name__=='__main__':
    n,modo=sys.argv[1:3];t=time.time();r=arma2(n);os.makedirs('/tmp/b3d/esc',exist_ok=True)
    k,s=(.6,14) if modo=='t' else (1.0,20) if n.startswith('sala') and n!='salon' else (1.4,26);C.scene.render.threads_mode='FIXED';C.scene.render.threads=1
    json.dump(r,open(f'/tmp/b3d/esc/g_{n}.json','w'));render(f'/tmp/b3d/esc/g_{n}.png',int(VW*k),int(VH*k),s,n in('dia','tarde','noche'));print('OK',n,time.time()-t)
