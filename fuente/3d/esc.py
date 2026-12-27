from obj import *
import bmesh,os,time
TH=math.radians(14);SI,CO=math.sin(TH),math.cos(TH);W0,H0=600,450
def _t():pass
def suelo(x,y,z=0):v=(H0/2-y)/100;return((x-W0/2)/100,(v-z*CO)/SI,z)
def aire(x,y,Y):v=(H0/2-y)/100;return((x-W0/2)/100,Y,(v-Y*SI)/CO)
ACT=None;REG={}
class dif:
    def __init__(s,k,c=None,r=None):s.k,s.c,s.r=k,c,r
    def __enter__(s):s.a=set(D.objects);return ACT==s.k
    def __exit__(s,*q):
        n=[o for o in D.objects if o not in s.a];C.view_layer.update();dg=C.evaluated_depsgraph_get();P=[]
        for o in n:
            if o.type=='EMPTY':continue
            e=o.evaluated_get(dg)
            for b in e.bound_box:
                w=o.matrix_world@Vector(b);P.append((W0/2+w.x*100,H0/2-(w.y*SI+w.z*CO)*100))
        bb=None if not P else[min(p[0] for p in P),min(p[1] for p in P),max(p[0] for p in P),max(p[1] for p in P)]
        REG[s.k]={'bb':bb,'c':s.c,'r':s.r}
def G(f,p,k=1,r=(0,0,0)):return grupo(f,p,k,r)
def fondoG(a,b,c=None):
    """telon del cielo: degradado propio, sin sombras"""
    m=D.materials.new('f');m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;n.clear();t=n.new('ShaderNodeTexCoord');s=n.new('ShaderNodeSeparateXYZ');q=n.new('ShaderNodeValToRGB');e=n.new('ShaderNodeEmission');o=n.new('ShaderNodeOutputMaterial')
    L.new(t.outputs['Window'],s.inputs[0]);L.new(s.outputs['Y'],q.inputs[0]);L.new(q.outputs[0],e.inputs[0]);L.new(e.outputs[0],o.inputs[0]);E_=q.color_ramp.elements;E_[0].position=.3;E_[0].color=srgb(b);E_[1].position=1;E_[1].color=srgb(a)
    bpy.ops.mesh.primitive_plane_add(size=120,location=(0,40*CO,-40*SI+3),rotation=(math.pi/2-TH,0,0));x=C.object;x.data.materials.append(m);x.visible_shadow=False;x.visible_diffuse=False;x.visible_glossy=False
def losa(px,z,m,alto=.06,b=.03):
    me=D.meshes.new('l');bm=bmesh.new();f=bm.faces.new([bm.verts.new((*suelo(x,y,z)[:2],z-alto)) for x,y in px]);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,alto));bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);o=D.objects.new('l',me);C.collection.objects.link(o);me.materials.append(m);return o
def piso(y,m,z=0):Y=suelo(0,y,z)[1];caja((0,Y-20,z-.5),(80,40,1),m,.01)
def oval(x,y,rx,ry,n=48,q=0):return[(x+rx*(1+q*math.sin(5*t))*math.cos(t),y+ry*(1+q*math.sin(5*t))*math.sin(t)) for t in[2*math.pi*i/n for i in range(n)]]
def lomas(L):
    for x,y,w,h,Y,c in L:p=aire(x,y,Y);bola(p,1,Mt(c),(w,1.5,h),seg=72)
def pared(y,c,z=0,ray=None):
    Y=suelo(0,y)[1];caja((0,Y+.5,5),(80,1,16),Mt(c),.01)
    if ray:
        for i in range(-12,13):caja((i*.8+.18,Y-.0,5),(.36,.02,16),Mt(ray),.004)
    caja((0,Y-.05,.09),(80,.12,.18),Mt(BLA),.03);return Y
def nino_en(x,y,k,rz=0,**q):G(lambda:o_nino(**q),suelo(x,y),k,(0,0,rz))
def fl(x,y,k,c,cen=AMA):G(lambda:o_flor(c,cen),suelo(x,y,.36*k),k)
def ps(x,y,k=1):G(o_pasto,suelo(x,y),k)
def parque():
    fondoG('#3fa4f7','#d3f2ff');piso(262,Mt('#7bd052'))
    lomas([(140,300,3.2,1.25,4,'#a8e477'),(470,310,3.6,1.15,5,'#b9ec8c'),(300,330,5,.95,3,'#90db62')])
    with dif('sol') as d:G(o_sol,aire(84,80,6),.62 if d else 1)
    G(o_nube,aire(236,66,8),.85);G(o_nube,aire(478,44,8),.6)
    with dif('techo',(62,236),44) as d:G(lambda:o_casa(MOR if d else '#ff7a59'),suelo(64,300),.78,(0,0,.12))
    with dif('pajaro') as d:
        if not d:G(lambda:o_pajaro(),aire(372,84,2),1.15)
    with dif('manz',(510,166),76) as d:G(lambda:o_arbol(not d),suelo(510,330),1.08)
    o=suelo(372,378)
    def res():
        for x in(-.2,.2):
            for y in(-.2,.2):cap((x,y,.02),(x,y,1.5 if x>0 else 1.1),.05,P('#ffb01f'))
        for z in(.3,.58,.86):cap((.2,-.2,z),(.2,.2,z),.04,P('#ffb01f'))
        caja((0,0,1.08),(.52,.52,.08),P(AZU),.03)
        pr=[(-.2,1.1),(-.45,1.03),(-.8,.7),(-1.1,.38),(-1.4,.2),(-1.75,.16)]
        prisma(pr+[(x,z-.08) for x,z in pr[::-1]],0,.46,P(ROJO),(0,0,0),1,.02)
        for y in(-.24,.24):tubo([(x,y,z+.06) for x,z in pr],.05,P('#ff6a55'))
    G(res,o)
    with dif('polo',(372,236),36) as d:G(lambda:o_nino('#43bf5b' if d else '#ff5fa0',largo=True,pant='#6a57c9'),(o[0],o[1],1.12),.8,(0,0,-.15))
    nino_en(108,404,.92,.1,polo='#ffb01f',gorro=AZU,pant='#8a5a3a')
    with dif('globo') as d:G(lambda:o_globo(AZU if d else ROJO),aire(152,222,suelo(150,404)[1]),.95)
    with dif('pelota') as d:p=suelo(222,414);G(lambda:o_pelota(*((AZU,BLA,VER) if d else(ROJO,BLA,AMA))),(p[0],p[1],.3),1.05)
    with dif('flor') as d:fl(300,428,1.15,'#b06af0' if d else '#ff6f91')
    fl(446,414,1.1,BLA);fl(566,404,1.05,'#b06af0');fl(30,436,1,NAR,BLA);ps(384,440);ps(520,440);ps(170,444);G(lambda:o_mari('#ff7eb0'),aire(430,352,suelo(0,420)[1]),.75)
def oveja(c):
    W=mat('#ffffff',.95,.3)
    junta([((0,0,.45),(.42,.3,.3),(0,0,0)),((-.3,0,.5),(.2,.24,.2),(0,0,0)),((-.14,-.08,.64),(.22,.24,.18),(0,0,0)),((.14,-.06,.66),(.22,.24,.18),(0,0,0)),((.3,0,.5),(.2,.24,.2),(0,0,0)),((-.2,-.12,.3),(.2,.2,.16),(0,0,0)),((.12,-.14,.3),(.22,.2,.16),(0,0,0))],W,.03,4)
    for x,y in[(-.22,-.1),(.2,-.1),(-.22,.12),(.2,.12)]:cap((x,y,.04),(x,y,.25),.055,P('#5b5170'))
    q=P(c,.6,.1);bola((.46,-.12,.6),.19,q,(.95,.95,1.1));bola((.46,-.08,.78),.13,W,(1.2,1,.7),seg=24)
    for s in(-1,1):bola((.46+s*.2,-.08,.66),.08,q,(1.4,.6,.7),(0,s*.5,0),seg=20);bola((.46+s*.07,-.29,.64),.034,Mt(BLA) if c!='#ffcfa8' else P('#1d1526',.1,1),seg=14)
    if c!='#ffcfa8':[bola((.46+s*.07,-.318,.64),.018,P('#1d1526',.1,1),seg=10) for s in(-1,1)]
def granja():
    fondoG('#4aaaf6','#ddf5ff');piso(270,Mt('#82d058'))
    lomas([(150,300,3.4,1.3,4,'#b8e97f'),(480,300,3.3,1.35,5,'#a5e06e'),(330,330,5,.95,3,'#94d964')])
    G(o_sol,aire(536,64,6),.72);G(o_nube,aire(424,54,8),.7);G(o_nube,aire(214,44,8),.6)
    o=suelo(128,318)
    def gra():
        prisma([(-.86,0),(-.86,1.18),(-.52,1.72),(0,2.05),(.52,1.72),(.86,1.18),(.86,0)],0,1.1,P('#ea4a43',.7,.1),b if False else(0,0,0),1,.03) if False else pol([(-.86,0),(-.86,1.18),(-.52,1.72),(0,2.05),(.52,1.72),(.86,1.18),(.86,0)],1.1,P('#ea4a43',.7,.1))
        pt=[(-1,1.1),(-.62,1.76),(0,2.14),(.62,1.76),(1,1.1)];pol(pt+[(x*1.04,z+.11) for x,z in pt[::-1]],1.35,P('#a52f38',.6,.1))
        caja((0,-.57,.42),(.74,.06,.84),P('#fff2d8',.7,0),.02)
        for a,b_ in[((-.33,.05),(.33,.8)),((.33,.05),(-.33,.8))]:cap((a[0],-.61,a[1]),(b_[0],-.61,b_[1]),.035,P('#ea4a43',.7,0))
    G(gra,o)
    with dif('ventana') as d:
        def v():
            if d:caja((0,0,0),(.42,.08,.42),P(BLA),.03);caja((0,-.03,0),(.32,.06,.32),P('#ffd54a'),.02)
            else:cil((0,0,0),.23,.08,P(BLA),(math.pi/2,0,0));cil((0,-.03,0),.18,.06,P('#ffd54a'),(math.pi/2,0,0))
            cap((0,-.07,-.17),(0,-.07,.17),.018,P(BLA));cap((-.17,-.07,0),(.17,-.07,0),.018,P(BLA))
        G(v,(o[0],o[1]-.58,1.4),1.1)
    for i in range(4):x=372+i*46;p=suelo(x,306);pol([(-.09,0),(-.09,.56),(0,.68),(.09,.56),(.09,0)],.08,P(BLA),(p[0],p[1],0),1,.02)
    for z in(.2,.44):p=suelo(440,306);caja((p[0],p[1]+.06,z),(1.78,.06,.1),P(BLA),.02)
    with dif('oveja',(490,240),36) as d:G(lambda:oveja('#ffcfa8' if d else '#5b5170'),suelo(446,316-14),1.0)
    with dif('cometa') as d:
        def c():
            for i,(a,k) in enumerate([(math.pi/2,ROJO),(0,AMA),(-math.pi/2,AZU),(math.pi,VER)]):
                v=[(0,.4),(.33,.03),(0,-.4),(-.33,.03)];pol([(0,.03),v[i],v[(i+1)%4]],.05,P(k),b=.004) if not d else None
            if d:cil((0,0,0),.36,.07,P(NAR),(math.pi/2,0,0));cil((0,-.03,0),.2,.07,P(AMA),(math.pi/2,0,0))
        G(c,aire(330,72,1))
    Y=suelo(0,366)[1];a=Vector(aire(330,108,1));b=Vector(aire(309,262,Y));tubo([a,(a+b)/2+Vector((-.25,0,-.1)),b],.012,P(OSC))
    with dif('sombrero',(268,238),36) as d:nino_en(268,366,.92,0,polo=AZU,gorro=MOR if d else AMA,pant='#3b4d8f')
    losa(oval(418,398,176,46,q=.03),.02,Mt('#e9cf8d'));losa(oval(418,398,164,40,q=.03),.045,P('#4db7f2',.12,1))
    with dif('pato') as d:p=suelo(462 if d else 344,388);G(o_pato,(p[0],p[1],.2),.85)
    p=suelo(520,404);G(o_pato,(p[0],p[1],.13),.5)
    with dif('pez') as d:
        if not d:p=suelo(400,424);G(lambda:o_pez('#ff7a3d','#ffd021'),(p[0],p[1],.27),.72,(0,-.35,0))
    with dif('girasol') as d:
        def g_():
            tubo([(0,0,0),(.02,0,.5),(0,0,1)],.045,Mt('#2f9a48'));bola((.16,0,.35),.16,Mt('#43bf5b'),(1.2,.4,.5),(0,-.5,0),seg=24)
            for i in range(12):a=i*math.pi/6;bola((.24*math.cos(a),-.03,1+.24*math.sin(a)),.1,P('#ff6f91' if d else '#ffcf1a',.6,0),(1.5,.4,.75),(0,-a,0),seg=20)
            bola((0,-.06,1),.18,Mt('#8a5227'),(1,.5,1))
        G(g_,suelo(560,346),.95)
    with dif('flor') as d:fl(170,420,1.1,AZU if d else '#ff6f91')
    fl(44,400,1.1,BLA);fl(100,432,1.05,'#b06af0');ps(214,440);ps(24,444);ps(130,392,.8)
def media(r,m,cols,h=.7,n=12):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=n*8,ring_count=48,radius=r);o=C.object;me=o.data;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<-.001],context='VERTS');bm.to_mesh(me);me.materials.clear()
    for k in cols:me.materials.append(P(k,.6,.1))
    for f in me.polygons:f.use_smooth=True;f.material_index=int((math.atan2(f.center.y,f.center.x)+math.pi)/(2*math.pi)*n-1e-6)%len(cols)
    o.scale=(1,1,h);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.03;return o
def cangrejo():
    c=P('#ff5a3c',.3,.8);bola((0,0,.16),.24,c,(1.25,.9,.72))
    for s in(-1,1):
        for i in(0,1,2):tubo([(s*.2,-.05+i*.08,.12),(s*.34,-.08+i*.08,.14),(s*.42,-.1+i*.08,.0)],.025,c)
        tubo([(s*.22,-.08,.22),(s*.34,-.12,.3),(s*.36,-.12,.42)],.035,c);bola((s*.37,-.12,.48),.1,c,(1,.7,1.1));pol([(-.04,0),(.04,0),(0,.12)],.2,P('#e9cf8d'),(s*.37,-.14,.52),1,.001) if False else None
        cap((s*.09,-.1,.28),(s*.09,-.12,.38),.022,c);bola((s*.09,-.13,.42),.055,P(BLA),seg=20);bola((s*.09,-.178,.425),.028,P('#1d1526',.1,1),seg=14)
    risa(-.225,.16,.08,.045,.012)
def playa():
    fondoG('#38a1f5','#d5f3ff');s=suelo(0,182);caja((0,s[1]-10,-.5),(80,20,1),P('#2fa2ea',.25,.6),.01)
    G(o_sol,aire(72,68,8),.85)
    with dif('nube') as d:
        if not d:G(o_nube,aire(250,64,8),.85)
    G(o_nube,aire(536,48,8),.6)
    on=[(x,283+9*math.sin(x/70)) for x in range(-40,660,10)];losa(on+[(660,500),(-40,500)],.03,P('#eafaff',.4,.2));losa([(x,y+13) for x,y in on]+[(660,560),(-40,560)],.06,Mt('#ffdf9c'),b=0)
    Z=.06
    o=suelo(424,238)
    def barco():
        pol([(-.6,.34),(.62,.34),(.42,-.02),(-.42,-.02)],.5,P(ROJO,.3,.6),b=.07);caja((0,0,.33),(1.12,.42,.05),P(MADC),.02);cap((0,0,.3),(0,0,1.5),.035,P(MAD))
        pol([(-.08,.48),(-.08,1.4),(-.5,.48)],.05,P(AMA,.7,0),b=.02)
    G(barco,o)
    with dif('vela') as d:G(lambda:pol([(.07,.45),(.07,1.5),(.62,.45)],.05,P('#35b14e' if d else BLA,.7,0),b=.02),(o[0],o[1]-.02,0))
    for x,y in[(60,214),(290,206),(540,220),(330,256),(230,252)]:losa(oval(x,y,22,2.6,24),.012,P('#bfeaff',.4,.2),.01);losa(oval(x+16,y+5,12,1.8,24),.012,P('#bfeaff',.4,.2),.01)
    p=suelo(116,376,Z);cap((p[0],p[1],Z),(p[0],p[1],1.95),.04,P(BLA))
    with dif('sombrilla',(116,212),66) as d:
        a=media(.95,None,([MOR,BLA] if d else ['#ff5a4a',BLA]),.62,10);a.location=(p[0],p[1],1.45);bola((p[0],p[1],2.07),.06,P(AMA),seg=16)
    t=losa([(46,372),(156,372),(174,396),(28,396)],Z+.03,P('#4fb0f2',.8,0))
    for k in(0,1,2):q=[(62+k*36,372),(74+k*36,372),(72+k*42,396),(56+k*42,396)];losa(q,Z+.036,P(BLA,.8,0))
    o=suelo(318,384,Z)
    def cas():
        A=Mt('#f0b45a');caja((0,.1,.3),(.8,.5,.6),A,.03)
        for x in(-.44,.44):cil((x,-.1,.36),.19,.72,A,bis=.03);[caja((x+.13*math.cos(t),-.1+.13*math.sin(t),.76),(.08,.08,.1),A,.01) for t in(.8,2.35,3.9,5.5)]
        cil((0,.1,.72),.2,.4,A,bis=.03);cil((0,.1,1.02),.24,.26,Mt('#e08f3c'),r2=.01,bis=.02)
        pol([(-.12,0),(-.12,.22),(0,.34),(.12,.22),(.12,0)],.04,Mt('#a8641f'),(0,-.16,0),1,.005)
        for x in(-.44,.44):caja((x,-.29,.45),(.08,.02,.14),Mt('#a8641f'),.005)
    G(cas,o,.95)
    with dif('bandera') as d:
        if not d:x,y=o[0],o[1]+.1;cap((x,y,1.1),(x,y,1.5),.02,P(MAD));pol([(0,.0),(.34,-.12),(0,-.24)],.03,P(ROJO),(x+.02,y,1.52),1,.005)
    nino_en(512,390,.95,-.1,polo='#43bf5b',gorro=AMA,pant='#ff7eb0')
    with dif('balde') as d:
        def bal():cil((0,0,.17),.14,.34,P(NAR if d else '#3d7ff0'),r2=.2,bis=.02);bola((0,0,.33),.18,Mt('#ffdf9c'),(1,1,.35));tubo([(-.2,0,.33),(-.14,-.1,.52),(0,-.13,.58),(.14,-.1,.52),(.2,0,.33)],.016,P(BLA))
        G(bal,suelo(574,412,Z),.95)
    with dif('cangrejo') as d:
        if not d:G(cangrejo,suelo(424,428,Z),.95)
    with dif('estrella') as d:G(lambda:o_estrella('#4fa8ff' if d else '#ff8a3d',.3),suelo(214,424,Z+.1),1,(-.75,0,.1))
    p=suelo(80,430,Z);G(lambda:o_pelota(VER,BLA,AMA),(p[0],p[1],Z+.25),.85)
def pulpo(triste):
    c=P('#b06af0',.3,.6);bola((0,0,.35),.42,c,(1,.85,1.05));bola((0,0,.08),.36,c,(1.02,.9,.5))
    for i,a in enumerate([-1.25,-.75,-.25,.25,.75,1.25]):x=math.sin(a);tubo([(x*.25,-.12*math.cos(a),.05),(x*.5,-.3,-.16),(x*.66,-.34,-.32),(x*.86,-.3,-.24 if i%2 else -.3)],.085,c,None,[1.1,1,.8,.45])
    for s in(-1,1):bola((s*.15,-.33,.42),.1,P(BLA),(1,.6,1.1),seg=24);bola((s*.15,-.395,.42),.056,P('#1d1526',.1,1),(1,.6,1.1),seg=20);bola((s*.28,-.3,.27),.055,P('#ff9fc8',.7,0),(1,.5,.7),seg=16)
    if triste:bola((0,-.36,.24),.075,P('#8f1f3f'),(1,.5,1.2),seg=20)
    else:risa(-.37,.29,.1,.07,.014)
def mar():
    fondoG('#3fb4f2','#1565b0')
    for x in(90,360,470):p=aire(x,150,30);m=mat('#8fdcff',.9,0,.4)
    piso(392,Mt('#f3d489'));lomas([(130,410,2.6,.42,-1.5,'#e6bf6b'),(480,414,2.6,.45,-1.2,'#e6bf6b')])
    lomas([(60,430,1.6,1.5,6,'#1d6fb5'),(560,430,1.8,1.9,7,'#1b67aa'),(300,440,2.2,1.3,8,'#1f76bd')])
    def sub():
        A=P('#ffcf24',.2,.9);N_=P(NAR,.3,.6);junta([((-.55,0,0),(.42,.4,.42),(0,0,0)),((.55,0,0),(.42,.4,.42),(0,0,0)),((-.2,0,0),(.45,.42,.43),(0,0,0)),((.2,0,0),(.45,.42,.43),(0,0,0))],A,.03,8)
        caja((-.05,0,.47),(.62,.34,.26),N_,.08);tubo([(-.1,0,.55),(-.1,0,.82),(.0,-.02,.9),(.14,-.05,.9)],.055,A);cil((.17,-.05,.9),.07,.06,P('#bfeaff',.1,1),(0,math.pi/2,0));pol([(-.9,.02),(-1.2,.32),(-1.2,-.32)],.1,N_)
        tubo([(-.7,-.33,-.2),(0,-.41,-.24),(.7,-.33,-.2)],.03,N_)
        for x in(-.5,0):cil((x,-.38,.04),.17,.08,N_,(math.pi/2,0,0));cil((x,-.41,.04),.125,.06,P('#bfeaff',.1,1),(math.pi/2,0,0))
    p=aire(182,112,0);G(sub,p,.95)
    with dif('ventana') as d:
        def v():
            if d:caja((0,0,0),(.32,.08,.32),P(NAR),.02);caja((0,-.03,0),(.23,.06,.23),P('#bfeaff',.1,1),.02)
            else:cil((0,0,0),.17,.08,P(NAR),(math.pi/2,0,0));cil((0,-.03,0),.125,.06,P('#bfeaff',.1,1),(math.pi/2,0,0))
        G(v,(p[0]+.48,p[1]-.36,p[2]+.04),.95)
    B=lambda x,y,r:bola(aire(x,y,0),r,mat('#d8f5ff',.05,.0,.12,1),seg=32)
    B(322,110,.09);B(334,82,.12)
    with dif('burbuja') as d:
        if not d:B(352,48,.18)
    with dif('pez') as d:G(lambda:o_pez('#ff7a3d',AMA),aire(*((400,186) if d else(456,96)),0),.95)
    G(lambda:o_pez('#ff7eb0',AMA),aire(552,176,1),.62);G(lambda:o_pez(AMA,'#3d7ff0'),aire(296,250,1),.66)
    def tor(c):
        V=P('#8ed36a',.5,.2);bola((0,0,.05),.4,P(c,.4,.5),(1.1,.85,.72));bola((0,0,-.03),.42,P('#e9d79a',.6,.1),(1.08,.86,.32));bola((.52,-.05,.06),.17,V)
        for x,z,a in[(-.3,-.16,.6),(.28,-.18,-.5)]:bola((x,-.25,z),.17,V,(1.3,.5,.65),(0,-a,0),seg=24)
        bola((-.48,0,-.03),.07,V,(1.4,.7,.6),seg=16)
        for x,z in[(-.18,.2),(.05,.26),(.24,.17),(-.02,.08)]:bola((x,-.3 if z<.1 else -.24,z),.075,P('#d8f0a0',.6,.1),(1,.35,.8),seg=18)
        bola((.58,-.2,.1),.035,P('#1d1526',.1,1),seg=14);risa(-.205,.02,.05,.03,.01) if False else None;tubo([(.54,-.215,.0),(.6,-.2,-.02),(.65,-.16,.01)],.01,P('#5b2333'))
    with dif('tortuga',(112,240),46) as d:G(lambda:tor('#c96f2e' if d else '#2f9a48'),aire(112,240,0),1)
    with dif('coral') as d:
        def cor():
            m=P('#a765e0' if d else '#ff5f86',.5,.2)
            for q in[[(0,0,0),(0,0,.4),(-.02,0,.85)],[(0,0,.25),(-.25,0,.38),(-.3,0,.7)],[(0,0,.4),(.24,0,.5),(.3,0,.86)],[(-.27,0,.45),(-.42,0,.52),(-.48,0,.68)]]:tubo(q,.085,m);bola(q[-1],.085,m,seg=20)
        G(cor,suelo(70,424),.95)
    for x,y,h in[(168,418,1.2),(192,424,.9),(560,414,1.25),(584,424,.85)]:p2=suelo(x,y);tubo([(p2[0],p2[1],0),(p2[0]+.12,p2[1],h*.33),(p2[0]-.1,p2[1],h*.66),(p2[0]+.06,p2[1],h)],.06,P('#2fae6a',.6,.1),None,[1.2,1,.9,.3])
    o=suelo(256,424)
    def conc():
        m=P('#ffb3c4',.4,.5);bola((0,-.05,.06),.34,P('#ff8fa6',.4,.5),(1,.8,.3))
        for i in range(7):a=(i-3)*.36;bola((.2*math.sin(a),.12,.12+.2*math.cos(a)),.2,m,(.42,.4,1.05),(0,a,0),seg=24)
    G(conc,o,1)
    with dif('perla') as d:
        if not d:bola((o[0],o[1]-.18,.24),.12,mat('#fffaf2',.12,.2,.15,1))
    def cof():
        m=P('#a4683a',.6,.1);caja((0,0,.2),(.84,.5,.4),m,.04);x=cil((0,0,.4),.25,.84,P('#c0793f',.6,.1),(0,math.pi/2,0));x.scale=(.9,1,1)
        for q in(-.36,.36):caja((q,-.02,.22),(.09,.53,.44),P('#ffc21a',.2,.8),.02);y=cil((q,0,.4),.27,.09,P('#ffc21a',.2,.8),(0,math.pi/2,0))
        caja((0,-.0,.41),(.86,.54,.06),P('#ffc21a',.2,.8),.02)
    o=suelo(366,424);G(cof,o,.95)
    with dif('cofre') as d:
        if d:G(lambda:pol(coraz(.15),.08,P(ROJO,.2,.8),b=.03),(o[0],o[1]-.3,.36),1.1)
        else:cil((o[0],o[1]-.27,.36),.1,.08,P('#ffe27a',.2,.8),(math.pi/2,0,0));bola((o[0],o[1]-.31,.36),.03,P(OSC),seg=12)
    with dif('pulpo',(480,300),52) as d:G(lambda:pulpo(d),aire(480,334,suelo(0,420)[1]),1.02)
def oso(c,s=1):
    m=P('#c98a4b',.8,0);bola((0,0,.24),.27,m,(1.02,.85,1));bola((0,-.04,.62),.29,m,(1.05,.9,.95))
    for q in(-1,1):bola((q*.22,0,.86),.11,m,(1,.6,1));bola((q*.22,-.05,.86),.065,P('#f0c290',.8,0),(1,.5,1),seg=20);bola((q*.2,-.28,.09),.12,m,(.95,1.1,.95));bola((q*.2,-.4,.09),.07,P('#f0c290',.8,0),(1,.4,1),seg=20);bola((q*.28,-.1,.33),.1,m,(.9,.9,1.4),(0,-q*.6,0));bola((q*.1,-.28,.66),.036,P('#1d1526',.1,1),seg=16)
    bola((0,-.26,.55),.115,P('#f5d6ae',.8,0),(1.1,.7,.8));bola((0,-.345,.585),.04,P('#33244d',.2,1),(1.2,.7,.8),seg=16)
    if c:lazo((0,-.3,.38),c)
def lazo(p,c,k=1):
    for q in(-1,1):bola((p[0]+q*.1*k,p[1],p[2]),.1*k,P(c,.5,.3),(1,.5,.72),(0,q*.35,0),seg=24)
    bola(p,.05*k,P(c,.5,.3),(1,.9,1),seg=16)
def zapato(s=1):
    m=P(ROJO,.4,.4);junta([((-.12*s,0,.13),(.15,.13,.13),(0,0,0)),((.1*s,0,.09),(.2,.13,.09),(0,0,0))],m,.02,3);junta([((-.08*s,0,.02),(.2,.14,.035),(0,0,0)),((.12*s,0,.02),(.2,.14,.035),(0,0,0))],P(BLA),.02,2)
    for i in(0,1):cap((.02*s+i*.07*s,-.07,.18-i*.03),(.02*s+i*.07*s,.07,.18-i*.03),.013,P(BLA))
def cuadro(x,y,Y,w,h,fig,m='#ffc94a'):
    p=aire(x,y,Y);caja((p[0],Y-.03,p[2]),(w,.1,h),P(m,.4,.4),.03);caja((p[0],Y-.07,p[2]),(w-.18,.06,h-.18),Mt('#eaf6ff'),.01);G(fig,(p[0],Y-.13,p[2]))
def dormitorio():
    fondoG('#ffffff','#ffffff');Y=pared(318,'#ffd9e8',ray='#ffc9de');piso(300,Mt('#dc9c62'))
    for y in(346,380,420):p=suelo(0,y);caja((0,p[1],.002),(80,.03,.006),Mt('#c07f45'),.001)
    p=aire(107,88,Y);caja((p[0],Y-.04,p[2]),(1.42,.14,1.24),P(BLA),.05);caja((p[0],Y-.09,p[2]),(1.22,.08,1.04),P('#2b3a96',.3,.4),.01)
    G(o_luna,(p[0]-.34,Y-.17,p[2]+.12),.68)
    G(lambda:o_estrella('#ffe27a',.09),(p[0]+.42,Y-.16,p[2]-.24));G(lambda:o_estrella('#ffe27a',.07),(p[0]+.45,Y-.16,p[2]+.32))
    with dif('estrella') as d:
        if not d:G(lambda:o_estrella('#ffe27a',.15),(p[0]+.22,Y-.18,p[2]+.18))
    caja((p[0],Y-.16,p[2]),(.06,.07,1.1),P(BLA),.02);caja((p[0],Y-.16,p[2]-.0),(1.26,.07,.06),P(BLA),.02) if False else None
    p=aire(262,78,Y);cil((p[0],Y-.05,p[2]),.36,.12,P(AZU,.3,.6),(math.pi/2,0,0));cil((p[0],Y-.1,p[2]),.28,.08,Mt(BLA),(math.pi/2,0,0),.01)
    for a in range(4):bola((p[0]+.22*math.cos(a*math.pi/2),Y-.15,p[2]+.22*math.sin(a*math.pi/2)),.022,P(OSC),seg=10)
    with dif('reloj',(262,78),36) as d:cap((p[0],Y-.17,p[2]),(p[0],Y-.17,p[2]+.18),.022,P(OSC));cap((p[0],Y-.17,p[2]),(p[0]+(-.14 if d else .14),Y-.17,p[2]),.026,P(ROJO))
    p=aire(417,140,Y);caja((p[0],Y-.2,p[2]),(1.36,.42,.09),P(MADC,.5,.2),.03);z=p[2]+.045
    for i,(k,h) in enumerate([(ROJO,.44),('#43bf5b',.54),(None,.48),(AMA,.56),(MOR,.46)]):
        L=lambda c:(caja((p[0]-.42+i*.2,Y-.22,z+h/2),(.17,.3,h),P(c,.45,.3),.03),caja((p[0]-.42+i*.2,Y-.375,z+h*.72),(.1,.01,.05),P(BLA),.003))
        if k:L(k)
        else:
            with dif('libro') as d:L(NAR if d else AZU)
    with dif('cuadro',(546,80),38) as d:cuadro(546,80,Y,.86,.86,lambda:pol([(-.24,-.2),(.24,-.2),(0,.24)],.08,P(ROJO),b=.03) if d else bola((0,0,0),.23,P(ROJO),(1,.3,1)))
    # cama vista de lado: patas al fondo de la pared
    b=suelo(178,384);y0=b[1]+.7
    M_=P(MAD,.5,.3);caja((b[0]-1.62,y0,.86),(.14,1.3,1.72),M_,.06);caja((b[0]+1.62,y0,.5),(.14,1.3,1.0),M_,.06);caja((b[0],y0,.38),(3.2,1.2,.3),M_,.05);caja((b[0],y0-.0,.66),(3.1,1.24,.34),P(BLA,.8,0),.1)
    with dif('almohada') as d:bola((b[0]-1.12,y0-.1,.98),.42,P('#ffe04a' if d else BLA,.8,.1),(1,1.1,.48))
    caja((b[0]+.42,y0-.02,.68),(2.2,1.34,.42),P('#58aef7',.8,.1),.14)
    for x,zz in[(-.35,.72),(.2,.6),(.75,.74),(1.25,.58)]:G(lambda:o_estrella(BLA,.1),(b[0]+x,y0-.7,zz),1)
    G(lambda:oso(None),(b[0]-.05,y0-.05,.86),.95)
    with dif('lazo') as d:lazo((b[0]-.05,y0-.05-.3*.95,.86+.38*.95),VER if d else ROJO,1.15)
    # velador
    v=suelo(528,376);Q=P('#f2ab58',.5,.3);R_=P('#ffd49a',.5,.3);caja((v[0],v[1]+.4,.46),(1.06,.8,.92),Q,.05);caja((v[0],v[1]+.4,.95),(1.16,.9,.07),P(MAD,.5,.3),.03)
    for zz in(.27,.68):caja((v[0],v[1]-.01,zz),(.88,.06,.34),R_,.03)
    bola((v[0],v[1]-.07,.68),.06,P(MAD),seg=20)
    with dif('cajon') as d:
        if d:cap((v[0]-.16,v[1]-.08,.27),(v[0]+.16,v[1]-.08,.27),.045,P(MAD))
        else:bola((v[0],v[1]-.07,.27),.06,P(MAD),seg=20)
    L0=(v[0],v[1]+.4,.98);cil((*L0[:2],1.01),.2,.05,M_);cap((*L0[:2],1.0),(*L0[:2],1.4),.04,M_)
    with dif('lampara') as d:
        cil((*L0[:2],1.62),.36,.5,mat('#7fe0b4',.6,.2,.12),r2=.22,bis=.02)
        if d:cil((*L0[:2],1.56),.343,.12,P(BLA,.6,0),r2=.31,bis=.005)
    losa(oval(330,418,140,27),.03,Mt('#a674ea'));losa(oval(330,418,112,20),.05,Mt('#d9c2ff'))
    lun=lambda x,y:losa(oval(x,y,9,5.4,24),.065,Mt(BLA));lun(376,416);lun(332,407);lun(338,428)
    with dif('alfombra',(284,418),28) as d:
        if not d:lun(284,418)
    G(zapato,suelo(66,424),1.15)
    with dif('zapato') as d:G(lambda:zapato(-1 if d else 1),suelo(134,428),1.15)
    p=suelo(540,424);G(lambda:o_pelota(AZU,BLA,AMA),(p[0],p[1],.27),.92)
def regalo(c,cinta,w=.72,lun=False):
    caja((0,0,.25),(w,w*.8,.5),P(c,.4,.4),.03);caja((0,0,.52),(w*1.08,w*.88,.13),P(c,.4,.4),.03)
    if cinta:caja((0,0,.28),(.13,w*.82,.62),P(cinta,.4,.4),.02);caja((0,0,.53),(.14,w*.9,.135),P(cinta,.4,.4),.02);[bola((q*.13,0,.68),.13,P(cinta,.4,.4),(1,.6,.7),(0,-q*.4,0),seg=24) for q in(-1,1)];bola((0,-.02,.64),.06,P(cinta,.4,.4),seg=16)
def fiesta():
    fondoG('#ffffff','#ffffff');Y=pared(334,'#bfeee0');piso(320,Mt('#f0ab7a'))
    for i in range(28):x=24+(i%7)*92+(46 if i//7%2 else 0);y=104+i//7*62;p=aire(x,y,Y);cil((p[0],Y-.0,p[2]),.06,.02,Mt('#9fdfcb'),(math.pi/2,0,0),.002)
    U=[(50,36),(104,44),(158,50),(212,54),(266,56),(320,56),(374,54),(428,50),(482,43),(536,36)];tubo([aire(x,y,Y-.2) for x,y in[(-10,24)]+U+[(610,22)]],.018,P(OSC))
    for i,(x,y) in enumerate(U):
        B=lambda c:pol([(-.2,0),(.2,0),(0,-.42)],.04,P(c,.6,.1),aire(x,y+2,Y-.22),1,.01)
        if i==3:
            with dif('banderin') as d:B(ROJO if d else ARCO[3])
        else:B(ARCO[(i*5)%6])
    with dif('globo') as d:G(lambda:o_globo(NAR if d else AZU),aire(56,140,Y-.6),.95)
    G(lambda:o_globo('#ff6f91'),aire(112,164,Y-.9),.85);G(lambda:o_globo(AMA),aire(564,142,Y-.6),.92)
    with dif('cuadro',(424,134),34) as d:cuadro(424,134,Y,.8,.74,lambda:o_estrella('#ffb01f',.24) if d else pol(coraz(.22),.1,P(ROJO),b=.03),BLA)
    nino_en(146,384,1.05,.12,polo='#ff7eb0',largo=True,pant='#6a57c9');nino_en(502,384,1.05,-.12,polo='#3d7ff0',pelo='#33261d',pant='#3b4d8f')
    def gorro(c,ray):
        cil((0,0,.25),.21,.5,P(c,.4,.4),r2=.02,bis=.01);bola((0,0,.52),.075,Mt(AMA if c!=AMA else ROJO),seg=20)
        if ray==1:[bola((x,-.17+z*.28,z),.04,P(BLA),(1,.5,1),seg=14) for x,z in[(-.07,.1),(.08,.13),(0,.27)]]
        if ray==2:[cil((0,0,z),.215-z*.38+.006,.07,P(BLA),r2=.215-(z+.07)*.38+.018,bis=.004) for z in(.08,.24)]
    a=suelo(146,384);G(lambda:gorro(AMA,1),(a[0],a[1]-.05,1.55*1.05-.08),1);a=suelo(502,384)
    with dif('gorro') as d:G(lambda:gorro('#b06af0',2 if d else 1),(a[0],a[1]-.05,1.55*1.05-.08),1)
    t=suelo(312,428);T=t[1]+.6;caja((t[0],T,.55),(2.5,1.1,1.1),P(BLA,.8,.1),.1);caja((t[0],T,1.12),(2.7,1.25,.12),P('#ff8fb8',.5,.3),.05)
    for i in range(7):bola((t[0]-1.08+i*.36,T-.6,1.05),.19,P('#ff8fb8',.5,.3),(1,.3,.9),seg=24)
    z=1.18;cx,cy=t[0]-.05,T;cil((cx,cy,z+.03),.92,.05,P('#e4ebf7'));
    cil((cx,cy,z+.27),.74,.44,Mt('#ffcb8a'),bis=.06)
    with dif('glaseado',(307,306),58) as d:
        cil((cx,cy,z+.47),.765,.1,P(BLA,.5,.3),bis=.04)
        if not d:
            for i in range(20):a=i*2*math.pi/20;cap((cx+.745*math.cos(a),cy+.745*math.sin(a),z+.45),(cx+.75*math.cos(a),cy+.75*math.sin(a),z+(.3 if i%2 else .22)),.075,P(BLA,.5,.3))
    cil((cx,cy,z+.7),.49,.4,P('#ff8fb8',.5,.3),bis=.06)
    for i in range(12):a=i*math.pi/6;bola((cx+.45*math.cos(a),cy+.45*math.sin(a),z+.91),.075,P(BLA,.5,.3),seg=20)
    def ve(c):cil((0,0,.14),.042,.3,P(c),bis=.01);bola((0,0,.37),.055,mat('#ffb01f',.4,0,1.2),(1,1,1.6),seg=18)
    for i in range(5):
        x=(cx-.3+i*.15,cy-.12+abs(i-2)*.05,z+.9)
        if i==2:
            with dif('vela') as d:
                if not d:G(lambda:ve(ARCO[i]),x)
        else:G(lambda:ve(ARCO[i]),x)
    bola((cx-.52,cy-.38,z+.56),.08,P(ROJO,.15,1),seg=24)
    with dif('cereza') as d:
        if not d:bola((cx+.52,cy-.38,z+.56),.08,P(ROJO,.15,1),seg=24)
    va=lambda c:(cil((0,0,.17),.1,.34,P(c),r2=.135,bis=.015),cap((.02,0,.2),(.1,0,.5),.018,P(BLA)))
    with dif('vaso') as d:G(lambda:va(AMA if d else AZU),(t[0]+1.12,T-.35,z))
    G(lambda:va('#43bf5b'),(t[0]-1.14,T-.35,z))
    with dif('cinta',(66,404),42) as d:G(lambda:regalo(MOR,'#6fe0ff' if d else AMA),suelo(66,438),.95,(0,0,.15))
    with dif('regalo',(546,404),42) as d:G(lambda:(regalo('#43bf5b',None if d else BLA)),suelo(546,438),.95,(0,0,-.15))
ESC={'parque':parque,'granja':granja,'playa':playa,'mar':mar,'dormitorio':dormitorio,'fiesta':fiesta}
def cam():
    c=D.cameras.new('c');c.type='ORTHO';c.ortho_scale=W0/100;o=D.objects.new('c',c);C.collection.objects.link(o);o.location=(0,-40*CO,40*SI);o.rotation_euler=(math.pi/2-TH,0,0);c.clip_end=200;C.scene.camera=o
def arma(n,act):
    global ACT;ACT=act;REG.clear();limpia();M.clear();ag=n=='mar';neutro(.72 if not ag else .8,'#eaf3ff' if not ag else '#bfe6ff');luz((.75,.12,.5),2.6,.22,'#fff0d8' if not ag else '#dff4ff');cam();ESC[n]();return{k:dict(v) for k,v in REG.items()}
def main(n,modo,k=2,sam=40):
    os.makedirs('/tmp/b3d/esc',exist_ok=True);s=lambda:C.scene.render;t=time.time()
    A=arma(n,None);C.scene.render.threads_mode='FIXED';C.scene.render.threads=TR
    if not SOLO:render(f'/tmp/b3d/esc/{n}.png',int(600*k),int(450*k),sam)
    if modo=='t':B={}
    out={};
    if modo=='d':
        for q in A:
            B=arma(n,q)
            if out.get(q):continue
            bs=[x['bb'] for x in(A[q],B[q]) if x['bb']];mg=26
            if n=='x':pass
            x0,y0=max(0,min(b[0] for b in bs)-mg),max(0,min(b[1] for b in bs)-mg);x1,y1=min(600,max(b[2] for b in bs)+mg+14),min(450,max(b[3] for b in bs)+mg)
            r=C.scene.render;r.use_border=True;r.use_crop_to_border=False;r.border_min_x=x0/600;r.border_max_x=x1/600;r.border_min_y=1-y1/450;r.border_max_y=1-y0/450
            r.threads_mode='FIXED';r.threads=TR
            if SOLO and q not in SOLO:out[q]=1;continue
            render(f'/tmp/b3d/esc/{n}-{q}.png',int(600*k),int(450*k),sam);out[q]={'a':A[q],'b':B[q],'caja':[x0,y0,x1,y1]}
        if SOLO:return
        json.dump(out,open(f'/tmp/b3d/esc/{n}.json','w'))
    else:json.dump(A,open(f'/tmp/b3d/esc/{n}.reg.json','w'))
    print('OK',n,time.time()-t)
TR=1;SOLO=[]
if __name__=='__main__':
    a=sys.argv[1:];TR=int(a[2]) if len(a)>2 else 1;SOLO=a[3:];main(a[0],a[1],*( (1,16) if a[1]=='t' else(2,40)))
