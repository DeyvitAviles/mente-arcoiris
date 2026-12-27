import sys;sys.path.insert(0,'/tmp/b3d')
from lib import *
import json
from mathutils import Matrix
from bpy_extras.object_utils import world_to_camera_view
ROJO,NAR,AMA,VER,AZU,MOR='#f0342f','#ff8a14','#ffd021','#38b84a','#2f8bf5','#8a48dc';ROSA='#ff6f9c';BLA='#ffffff';MAD='#b9743a';MADC='#e3a865';PIEL='#ffcfa3';OSC='#33244d'
def P(c,r=.35,coat=.5):return mat(c,r,.08,0,coat)
def Mt(c):return mat(c,.85,.08)
def grupo(fn,pos=(0,0,0),k=1,rot=(0,0,0)):
    a=set(D.objects);fn();n=[o for o in D.objects if o not in a];e=D.objects.new('g',None);C.collection.objects.link(e)
    for o in n:
        if o.parent is None:o.parent=e
    e.location=pos;e.scale=(k,)*3 if not isinstance(k,tuple) else k;e.rotation_euler=rot;return n
def cap(a,b,r,m,r2=None):
    r2=r2 or r;tubo([a,tuple((x+y)/2 for x,y in zip(a,b)),b],1,m,None,[r,(r+r2)/2,r2]);bola(a,r,m,seg=24);bola(b,r2,m,seg=24)
def cil(p,r,h,m,rot=(0,0,0),bis=.03,v=48,r2=None):
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=p,rotation=rot)
    else:bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2,depth=h,location=p,rotation=rot)
    o=C.object;fin(o,m);b=o.modifiers.new('b','BEVEL');b.width=bis;b.segments=4;b.limit_method='ANGLE';b.angle_limit=.6;return o
def toro(p,R,r,m,rot=(math.pi/2,0,0),e=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=16,location=p,rotation=rot);o=C.object;o.scale=e;return fin(o,m)
def pol(pts,g,m,p=(0,0,0),k=1,b=.03):return prisma(pts,0,g,m,p,k,b)
def ngon(n,r,rot=90):return [(r*math.cos(math.radians(rot+i*360/n)),r*math.sin(math.radians(rot+i*360/n))) for i in range(n)]
def est(r,q=.5,n=5):return [((r if i%2==0 else r*q)*math.cos(math.pi/2+i*math.pi/n),(r if i%2==0 else r*q)*math.sin(math.pi/2+i*math.pi/n)) for i in range(n*2)]
def coraz(r):return [(r*.062*16*math.sin(t)**3,r*.062*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))+r*.1) for t in[2*math.pi*i/60 for i in range(60)]]
def ojos(dx,y,z,r,brillo=True):
    for s in(-1,1):
        bola((s*dx,y,z),r,P('#1d1526',.12,1),(1,.6,1.15),seg=24)
        if brillo:bola((s*dx+r*.3,y-r*.55,z+r*.45),r*.33,mat(BLA,.2,0,2),(1,.5,1),seg=12)
def risa(y,z,w,h,r=.012):tubo([(-w,y,z),(-w*.5,y-.01,z-h*.75),(0,y-.015,z-h),(w*.5,y-.01,z-h*.75),(w,y,z)],r,P('#5b2333',.4))
# ---- objetos (1 unidad = 100 px, mismos origenes que los dibujos anteriores) ----
def o_arbol(manz=True,col='#46bd4b'):
    junta([((0,.1,1.72),(.78,.6,.6),(0,0,0)),((-.62,.1,1.42),(.5,.45,.42),(0,0,0)),((.6,.1,1.45),(.5,.45,.42),(0,0,0)),((-.3,.1,2.02),(.46,.42,.4),(0,0,0)),((.34,.1,2.0),(.46,.42,.4),(0,0,0))],Mt(col),.035,6)
    tubo([(0,0,0),(.03,0,.55),(0,0,1.25)],.17,Mt('#9a5f33'),None,[1.4,.9,1])
    if manz:
        for x,z in[(-.58,1.4),(-.18,1.95),(.32,1.42),(.46,1.9),(-.14,1.42)]:bola((x,-.52 if abs(x)<.4 else -.42,z),.115,P(ROJO,.25,1),seg=28)
def o_pino():
    cil((0,0,.03),.05,.16,Mt('#7a4a28'))
    for z,r in[(.18,.27),(.34,.21),(.48,.14)]:cil((0,0,z),r,.24,Mt('#2f9a48'),r2=.01,bis=.03)
def o_casa(t=ROJO):
    caja((0,0,.33),(.92,.7,.66),Mt('#fff2d8'),.05);prisma([(-.62,.62),(0,1.14),(.62,.62)],0,.85,P(t,.6,.2),(0,0,0),1,.05);cil((0,-.36,.28),.16,.06,P(MAD),(math.pi/2,0,0));caja((0,-.36,.14),(.32,.06,.28),P(MAD),.02)
    for x in(-.3,.3):caja((x,-.36,.43),(.19,.06,.19),P('#7fd0ff'),.03)
def o_flor(c=ROSA,cen=AMA):
    tubo([(0,.03,-.36),(.01,.03,-.15),(0,.03,0)],.024,Mt('#2f9a48'));bola((.1,.02,-.24),.09,Mt('#43bf5b'),(1.1,.4,.55),(0,-.6,0),seg=20)
    for i in range(5):
        a=math.pi/2+i*2*math.pi/5;bola((.115*math.cos(a),0,.115*math.sin(a)),.095,P(c,.5,.2),(1,.5,1),seg=24)
    bola((0,-.045,0),.075,P(cen,.5,.2),(1,.6,1),seg=20)
def o_pasto():
    for x,h,a in[(-.16,.2,-.5),(-.06,.3,-.2),(.05,.33,.12),(.15,.22,.5)]:cil((x+a*h*.5,0,h/2),.05,h,Mt('#2fa348'),(0,a,0),r2=.005,bis=.01)
def o_nube(c=BLA):junta([((0,0,.05),(.46,.3,.32),(0,0,0)),((-.5,0,-.04),(.32,.24,.2),(0,0,0)),((.44,0,-.03),(.34,.24,.22),(0,0,0)),((.14,0,.14),(.3,.24,.26),(0,0,0))],mat(c,.9,.35 if c==BLA else .1),.03,8)
def o_sol(cara=True):
    bola((0,0,0),.42,P(AMA,.35,.5),(1,.7,1))
    for i in range(12):
        a=i*math.pi/6;pol([(-.09,.46),(.09,.46),(0,.66)],.1,P('#ffab1a'),b=.03).rotation_euler=(0,a,0)
    if cara:ojos(.14,-.28,.07,.045);risa(-.29,-.06,.14,.09,.018)
    for s in(-1,1):bola((s*.25,-.235,-.05),.055,P('#ff9a3c',.7,0),(1,.4,.7),seg=16)
def o_pajaro(c=AZU):
    bola((-.05,0,0),.22,P(c),(1.2,.9,.95));bola((.13,-.02,.1),.15,P(c));bola((-.12,-.17,.04),.14,P('#bfe3ff'),(1.2,.4,.7),(0,-.5,0));pol([(-.26,.0),(-.5,.13),(-.48,-.08)],.08,P(c));cil((.31,-.02,.09),.055,.14,P(NAR),(0,math.pi/2,0),r2=.005,bis=.01);bola((.19,-.155,.13),.036,P('#1d1526',.12,1),seg=16);bola((.2,-.185,.143),.012,mat(BLA,.2,0,2),seg=8)
def o_mari(c='#b06af0'):
    for s in(-1,1):bola((s*.15,0,.08),.15,P(c),(1,.25,.85),(0,s*.4,0),seg=28);bola((s*.1,0,-.09),.105,P(AMA),(1,.25,.9),seg=24);tubo([(s*.02,-.03,.14),(s*.05,-.03,.2),(s*.09,-.03,.24)],.012,P(OSC))
    bola((0,-.03,0),.05,P(OSC),(.9,.9,3.0),seg=20)
def o_globo(c=ROJO):
    bola((0,0,0),.34,P(c,.12,1),(1,.9,1.08));cil((0,0,-.38),.06,.07,P(c,.2),r2=.02,bis=.01);tubo([(0,0,-.4),(.05,0,-.6),(-.04,0,-.88)],.01,P(OSC));bola((-.12,-.27,.14),.05,mat(BLA,.2,0,1.2),(.7,.3,1.4),(0,.4,0),seg=16)
def o_pelota(a=ROJO,b=BLA,c=AMA,r=.3):
    m=D.materials.new('pel');m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;q=next(x for x in n if x.type=='BSDF_PRINCIPLED');q.inputs['Roughness'].default_value=.2;q.inputs['Coat Weight'].default_value=.8
    ob=bola((0,0,0),r,m,rot=(.35,.3,0));ob.data.materials.clear()
    for k in(a,b,c,b,AZU,b):ob.data.materials.append(P(k,.2,.9))
    for f in ob.data.polygons:
        x,y,z=f.center;f.material_index=int(((math.atan2(y,x)+math.pi+.5)%(2*math.pi))/(2*math.pi)*6)%6
    bola((r*.28,-r*.32,r*.9),r*.16,P(AZU))
def o_lupa(k='#7a4fd0'):
    toro((0,0,0),.31,.065,P(k));cil((0,.01,0),.3,.03,P('#c9eeff',.08,1),(math.pi/2,0,0));cap((.27,0,-.27),(.56,0,-.56),.085,P(k));bola((-.12,-.05,.12),.05,mat(BLA,.2,0,1.5),(1.7,.3,.7),(0,-.7,0),seg=16)
def o_raton():
    G=mat('#c9bfe0',.7,.15);bola((0,.03,-.09),.2,G,(1,.9,.95));bola((0,-.03,.12),.235,G,(1,.9,.86))
    for s in(-1,1):bola((s*.2,.05,.29),.15,G,(1,.45,1),seg=28);bola((s*.2,-.01,.29),.095,P('#ffaec2',.6,.1),(1,.4,1),seg=24);bola((s*.1,-.12,-.26),.08,P('#ffaec2',.6,.1),(1,1.2,.6),seg=20);bola((s*.17,-.17,.06),.04,P('#ff9fb6',.7,0),(1,.5,.7),seg=16)
    ojos(.09,-.2,.15,.045);bola((0,-.25,.06),.04,P(ROSA),seg=20);risa(-.225,.02,.05,.03,.01);tubo([(.12,.1,-.2),(.36,.1,-.18),(.4,.1,.04),(.33,.1,.14)],.028,P('#ff9fb5',.5,.1))
def o_queso():
    pol([(-.31,-.22),(.32,-.22),(.32,-.02),(-.31,.2-.02)],.36,P('#ffce2e',.4,.3),b=.04)
    for x,z,r in[(-.13,-.07,.055),(.09,-.13,.045),(.22,-.05,.035),(-.22,.03,.03)]:bola((x,-.185,z),r,P('#e69a12',.6,0),(1,.35,1),seg=20)
def o_trampa():
    caja((0,0,-.13),(.62,.46,.12),P(MAD,.6,.1),.03);toro((-.08,-.0,.02),.16,.02,P('#8d97ad',.2,.8),(1.15,0,0));cap((-.24,-.05,-.03),(.02,-.05,-.03),.018,P('#8d97ad',.2,.8));pol([(-.12,-.05),(.1,-.05),(.1,.02),(-.12,.09)],.14,P('#ffce2e'),(.17,-.05,.0),1,.02)
def o_ratocasa():
    cil((0,0,-.1),.42,.5,Mt('#ffd9a3'),bis=.08);bola((0,0,.16),.56,P(ROJO,.3,.8),(1,.95,.66));
    pts=[(-.17,-.34),(-.17,-.1)]+[(-.17*math.cos(t),-.1+.17*math.sin(t)) for t in[math.pi*i/12 for i in range(1,12)]]+[(.17,-.1),(.17,-.34)]
    pol(pts,.1,P('#7a4424'),(0,-.42,0),1,.03);bola((.09,-.49,-.2),.025,P(AMA),seg=12)
    for s in(-1,1):cil((s*.29,-.32,-.08),.075,.06,P('#7fd0ff',.1,1),(math.pi/2,0,s*.6))
    for x,z,r in[(-.26,.34,.085),(.06,.42,.09),(.34,.28,.075),(-.02,.2,.06),(-.42,.14,.05)]:
        y=-.53*math.sqrt(max(.01,1-(x/.56)**2-((z-.16)/.37)**2));bola((x,y,z),r,Mt(BLA),(1,.45,1),seg=24)
def o_hongo():
    cil((0,0,.09),.07,.2,Mt('#fff2d8'));bola((0,0,.2),.21,P('#ee4640'),(1,1,.75));[bola((x,-.17,z),r,Mt(BLA),(1,.4,1),seg=16) for x,z,r in[(-.08,.25,.04),(.07,.28,.035),(.1,.18,.03)]]
def o_mata():junta([((-.32,0,-.02),(.27,.24,.25),(0,0,0)),((.32,0,-.03),(.26,.24,.24),(0,0,0)),((0,0,.08),(.35,.28,.34),(0,0,0)),((0,0,-.12),(.55,.24,.16),(0,0,0))],Mt('#3fae4c'),.03,5)
def o_estrella(c='#ffce1a',r=.42):pol(est(r,.54),.17,P(c,.25,.8),b=.06)
def o_luna():
    A=[(.4*math.cos(t),.4*math.sin(t)) for t in[math.radians(a) for a in range(55,306,8)]];B=[(.17+.32*math.cos(t),.32*math.sin(t)) for t in[math.radians(a) for a in range(290,69,-8)]]
    pol(A+B,.18,P('#ffd95e',.35,.5),(-.02,0,0),1,.05)
def o_pato():
    bola((-.04,0,-.08),.27,P(AMA),(1.25,.95,.85));bola((.2,-.02,.22),.19,P(AMA));pol([(-.3,.02),(-.5,.2),(-.46,-.06)],.16,P(AMA),b=.06);bola((-.06,-.22,-.05),.16,P('#ffb91f'),(1.2,.4,.75),(0,.2,0));bola((.41,-.04,.19),.08,P(NAR),(1.5,1,.55),seg=20);bola((.25,-.18,.28),.04,P('#1d1526',.1,1),seg=16);bola((.262,-.215,.296),.014,mat(BLA,.2,0,2),seg=8)
def o_gato():
    bola((0,0,0),.35,P(NAR),(1.05,.8,.92))
    for s in(-1,1):pol([(-.13,-.1),(.13,-.1),(s*.05,.2)],.14,P(NAR),(s*.22,0,.29),1,.04);pol([(-.07,-.05),(.07,-.05),(s*.03,.1)],.05,P('#ffb3c4'),(s*.22,-.08,.28),1,.02);[tubo([(s*.13,-.29,-.08+q*.04),(s*.3,-.26,-.08+q*.07),(s*.44,-.2,-.08+q*.1)],.009,P(OSC)) for q in(-1,.3)];bola((s*.1,-.26,-.1),.09,P('#ffe3c4',.6,.1),(1,.6,.8),seg=20)
    ojos(.14,-.265,.06,.06);bola((0,-.33,-.05),.035,P(ROSA),(1.2,.8,.8),seg=16);risa(-.335,-.1,.07,.03,.01)
    for x in(-.07,0,.07):cap((x,-.2,.27),(x*.9,-.255,.18),.016,P('#c95d0c'))
def o_pez(c=AZU,al='#ffb42e'):
    bola((.05,0,0),.27,P(c),(1.12,.6,.86));pol([(-.16,0),(-.42,.24),(-.36,0),(-.42,-.24)],.09,P(al),b=.04);pol([(-.1,0),(.12,0),(-.06,.16)],.07,P(al),(.02,0,.19),1,.03);bola((.2,-.13,.05),.055,Mt(BLA),(1,.6,1),seg=20);bola((.215,-.165,.05),.03,P('#1d1526',.1,1),seg=16);toro((.03,0,0),.215,.018,Mt(BLA),(0,math.pi/2,0),(1.0,.68,1))
def o_rana():
    V=P('#43bf5b');bola((0,0,-.05),.35,V,(1.08,.8,.8))
    for s in(-1,1):bola((s*.17,-.04,.22),.13,V,seg=28);bola((s*.17,-.14,.24),.085,Mt(BLA),(1,.6,1),seg=20);bola((s*.17,-.19,.24),.048,P('#1d1526',.1,1),(1,.6,1),seg=16);bola((s*.26,-.23,-.06),.05,P('#ff9fb6',.7,0),(1,.5,.7),seg=16)
    risa(-.29,-.06,.19,.12,.017)
def o_mariq():
    bola((0,0,-.05),.31,P(ROJO,.2,1),(1,.75,1));bola((0,-.02,.24),.17,P(OSC),(1.05,.85,.85));tubo([(0,-.2,.2),(0,-.245,-.05),(0,-.18,-.32)],.016,P(OSC))
    for s in(-1,1):
        for x,z,r in[(.15,.05,.06),(.14,-.18,.055)]:bola((s*x,-.19,z),r,P(OSC),(1,.4,1),seg=20)
        tubo([(s*.05,0,.36),(s*.1,0,.44),(s*.17,0,.47)],.014,P(OSC));bola((s*.17,0,.47),.03,P(OSC),seg=12);bola((s*.07,-.15,.27),.04,Mt(BLA),(1,.5,1),seg=16);bola((s*.07,-.175,.27),.02,P('#1d1526'),seg=10)
def o_manz(c=ROJO):junta([((-.12,0,.0),(.24,.27,.29),(0,0,0)),((.12,0,.0),(.24,.27,.29),(0,0,0))],P(c,.18,1),.022,4);tubo([(0,0,.2),(.01,0,.34),(.06,0,.41)],.025,Mt('#7a4a28'));bola((.17,-.02,.36),.12,P('#43bf5b'),(1.2,.35,.55),(0,-.5,0),seg=24);bola((-.17,-.2,.13),.05,mat(BLA,.2,0,1),(.7,.4,1.4),(0,.3,0),seg=12)
def o_plat():tubo([(-.38,0,.12),(-.2,0,-.12),(.08,0,-.17),(.3,0,.02),(.36,0,.26)],.13,P('#ffd42a',.4,.4),None,[.35,.95,1.05,.9,.4]);cap((.355,0,.25),(.38,0,.36),.04,Mt('#7a4a28'));bola((-.385,0,.125),.05,Mt('#7a4a28'),seg=16)
def o_carro(c=AZU):
    caja((0,0,-.02),(.82,.4,.2),P(c,.18,1),.08);pol([(-.26,0),(-.17,.23),(.13,.23),(.27,0)],.34,P(c,.18,1),(0,0,.06),1,.05);pol([(-.18,.02),(-.13,.17),(-.02,.17),(-.02,.02)],.37,P('#d8f1ff',.1,1),(0,0,.07),1,.01);pol([(.03,.02),(.03,.17),(.1,.17),(.18,.02)],.37,P('#d8f1ff',.1,1),(0,0,.07),1,.01)
    for x in(-.22,.22):cil((x,-.16,-.13),.125,.14,P('#2b2238',.6,.1),(math.pi/2,0,0));cil((x,-.235,-.13),.055,.03,P('#eceaf5'),(math.pi/2,0,0),bis=.01)
    bola((.41,-.1,-.0),.045,P('#ffe27a'),seg=16)
def forma(f,c):
    m=P(c,.25,.7)
    if f=='circulo':bola((0,0,0),.36,m)
    elif f=='cuadrado':caja((0,0,0),(.64,.34,.64),m,.08)
    else:pol({'triangulo':[(0,.38),(.4,-.32),(-.4,-.32)],'estrella':est(.43,.52),'pentagono':ngon(5,.4),'rombo':[(0,.43),(.33,0),(0,-.43),(-.33,0)],'corazon':coraz(.38),'hexagono':ngon(6,.39,0)}[f],.28,m,b=.07 if f!='estrella' else .05)
def o_medalla(i):
    for s in(-1,1):pol([(s*.52,.96),(s*.12,.96),(s*.0,.42),(s*.3,.1)],.05,P(ROJO,.7,0),(0,.1,0),1,.01);pol([(s*.38,.965),(s*.25,.965),(s*.08,.45),(s*.2,.25)],.05,P(AZU,.7,0),(0,.07,0),1,.005)
    cil((0,0,-.26),.62,.16,P('#ffc21a',.18,1),(math.pi/2,0,0),.05);cil((0,-.07,-.26),.5,.06,P('#fff0b0',.4,.3),(math.pi/2,0,0),.02)
    if i==0:grupo(o_lupa,(-.07,-.17,-.18),.72)
    if i==1:grupo(o_queso,(0,-.2,-.26),1)
    if i==2:grupo(lambda:forma('estrella',NAR),(0,-.15,-.27),.78)
    if i==3:grupo(lambda:(caja((-.17,0,0),(.13,.1,.17),P('#6a35d0'),.02),pol([(-.12,.08),(.06,.22),(.06,-.22),(-.12,-.08)],.1,P('#6a35d0'),b=.02),[tubo([(x,0,z),(x+w,0,0),(x,0,-z)],.03,P('#6a35d0')) for x,z,w in[(.14,.12,.05),(.22,.21,.09)]]),(-.04,-.17,-.26),1)
def o_nino(polo=ROSA,pelo='#6b3f24',largo=False,gorro=None,pant='#3d6fd0'):
    K=mat(PIEL,.55,.25)
    for s in(-1,1):cap((s*.12,0,.42),(s*.12,0,.12),.095,Mt(pant));bola((s*.13,-.05,.05),.11,P(BLA),(1,1.4,.62),seg=24);cap((s*.2,0,.74),(s*.36,0,.86),.075,Mt(polo));cap((s*.36,0,.86),(s*.46,-.02,1.1),.058,K);bola((s*.465,-.02,1.14),.08,K,seg=20)
    junta([((0,0,.62),(.25,.2,.24),(0,0,0)),((0,0,.42),(.25,.2,.16),(0,0,0))],Mt(polo),.03,4)
    bola((0,0,1.14),.34,K,(1,.92,.96));H=mat(pelo,.6,.1)
    bola((0,.06,1.2),.365,H,(1.02,.95,.98) if not gorro else (1.02,.9,.8))
    if not gorro:bola((-.16,-.2,1.36),.17,H,(1.2,.8,.7),(0,.4,0),seg=28);bola((.14,-.2,1.38),.16,H,(1.2,.8,.7),(0,-.4,0),seg=28)
    if largo:
        for s in(-1,1):bola((s*.31,.08,.98),.14,H,(.8,.8,1.6),seg=28)
    bola((0,-.07,1.09),.315,K,(1,.9,.82));ojos(.115,-.345,1.12,.042);risa(-.355,1.04,.075,.05,.012)
    for s in(-1,1):bola((s*.2,-.3,1.04),.05,P('#ff9d9d',.8,0),(1,.4,.7),seg=16)
    if gorro:bola((0,.0,1.3),.36,P(gorro,.6,.1),(1.03,1,.72));bola((0,-.2,1.27),.36,P(gorro,.6,.1),(1.02,.75,.12))
def malla_cam(w,h,ang,W,Hh):
    """camara ortografica: el centro del lienzo (w x h px) es el origen; 100 px = 1 unidad"""
    c=D.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(w,h)/100;o=D.objects.new('c',c);C.collection.objects.link(o);t=math.radians(ang)
    o.location=(0,-40*math.cos(t),40*math.sin(t));o.rotation_euler=(math.pi/2-t,0,0);c.clip_end=200;C.scene.camera=o;C.scene.render.resolution_x=W;C.scene.render.resolution_y=Hh;return o
def neutro(f=.95,c='#eef4ff'):
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;L=w.node_tree.links;bg=n.get('Background') or n.new('ShaderNodeBackground');ou=next((x for x in n if x.type=='OUTPUT_WORLD'),None) or n.new('ShaderNodeOutputWorld');L.new(bg.outputs[0],ou.inputs[0]);bg.inputs[0].default_value=srgb(c);bg.inputs[1].default_value=f
