from obj import *
import os,time
SAL='/tmp/b3d/spr';os.makedirs(SAL,exist_ok=True)
S={} # nombre: (constructor, x0,y0,w,h, px por unidad de dibujo)
def s(n,f,x,y,w,h,k=2):S[n]=(f,x,y,w,h,k)
s('arbol',lambda:o_arbol(),-124,-246,248,258);s('arbolS',lambda:o_arbol(False),-124,-246,248,258,1);s('pino',o_pino,-32,-66,64,78,3);s('casa',lambda:o_casa('#ff7a59'),-68,-122,136,132)
for n,c,q in[('rosa',ROSA,AMA),('blanco',BLA,AMA),('morado','#b06af0',AMA),('naranja',NAR,BLA)]:s('flor_'+n,lambda c=c,q=q:o_flor(c,q),-26,-26,52,68,3)
s('pasto',o_pasto,-32,-40,64,46,2);s('nube',o_nube,-94,-56,188,90);s('sol',o_sol,-70,-70,140,140,2.5);s('mata',o_mata,-66,-46,132,82)
for n,c in[('azul',AZU),('rosa','#ff7eb0')]:s('pajaro_'+n,lambda c=c:o_pajaro(c),-54,-34,96,62,3)
for n,c in[('morada','#b06af0'),('rosa','#ff7eb0')]:s('mari_'+n,lambda c=c:o_mari(c),-34,-30,68,56,3)
for i,c in enumerate(ARCO):s(f'globo_{i}',lambda c=c:o_globo(c),-38,-42,76,134,2)
s('pelota',lambda:o_pelota(),-34,-34,68,68,3);s('lupa',o_lupa,-42,-42,110,110,3.5);s('raton',o_raton,-42,-46,92,82,4);s('queso',o_queso,-38,-28,76,56,3.5);s('trampa',o_trampa,-38,-28,76,56,3);s('ratocasa',o_ratocasa,-64,-62,128,106,3.5);s('hongo',o_hongo,-25,-40,50,46,3)
s('estrella',lambda:o_estrella(),-46,-46,92,92,4);s('luna',o_luna,-46,-46,92,92,4)
for i in range(4):s(f'medalla{i}',lambda i=i:o_medalla(i),-68,-104,136,198,2)
for n,f in[('gato',o_gato),('pato',o_pato),('pez',o_pez),('rana',o_rana),('mariquita',o_mariq),('manzana',o_manz),('platano',o_plat),('carro',o_carro)]:s('p_'+n,f,-52,-52,104,104,3)
COL={'rojo':ROJO,'azul':'#2f7bf0','amarillo':'#ffd021','verde':VER,'naranja':NAR,'morado':MOR,'rosado':'#ff7eb0'}
for f in['circulo','cuadrado','triangulo','estrella','pentagono','rombo','corazon','hexagono']:
    for c in COL:s(f'f_{f}_{c}',lambda f=f,c=c:forma(f,COL[c]),-48,-48,96,96,2.6)
# perrito por partes: lo de 'tapa' recorta la parte (queda delante de ella) y el resto solo da sombra
CARA=['cabeza','cuerpo']
PARTES={'cuerpo':(0,[]),'cuerpoS':(1,[]),'brazo':(1,[]),'cola':(0,[]),'orejaI':(0,[]),'orejaD':(0,[]),'cabeza':(0,[]),'ojos':(0,['cabeza']),'ojosF':(0,['cabeza']),'boca':(0,['cabeza']),'gorro':(0,['cabeza'])}
def parte(n):
    sa,tapa=PARTES[n];perro(bool(sa),n=='gorro',False,'x');m='cuerpo' if n=='cuerpoS' else n
    if m=='cuerpo':bola((0,-.05,1.3),.36,mat('#fffaf4',.75,.25))['g']='cuerpo'
    for o in D.objects:
        if 'g' not in o or o['g']==m:continue
        if o['g'] in tapa:o.is_holdout=True
        else:
            o.visible_camera=False
            if m!='cuerpo' or o['g']!='cabeza':o.hide_render=True
for n in PARTES:s('perro_'+n,lambda n=n:parte(n),-150,-315,300,335,2.4)

def tit():texto('Mente Arcoíris',ARCO,1.5,0,-.72,True,.25)
def arcoi():
    for i,k in enumerate(ARCO):R=5.75-i*.29;tubo([(R*math.cos(a),0,R*math.sin(a)) for a in[-.02+(math.pi+.04)*j/24 for j in range(25)]],.148,mat(k,.4,.1,.12,.3))
def tablero():
    W=P('#e9b06c',.5,.2);caja((0,.1,0),(12.28,.5,2.12),W,.3);caja((0,-.1,0),(11.8,.25,1.66),P('#fff8ea',.7,0),.24)
s('p_nube',lambda:o_nube('#7cc4ff'),-94,-56,188,90)
s('titulo',tit,-560,-150,1120,300,1.7);s('arco',arcoi,-600,-600,1200,612,1.2);s('tablero',tablero,-630,-125,1260,250,1.5)
for i,c in enumerate(['#ffc91f','#38b84a','#b06af0']):s(f'ped{i}',lambda c=c:(caja((0,0,0),(1.6,1.5,.46),P(c,.35,.6),.16)),-90,-50,180,100,2)
def main(ns):
    json.dump({k:v[1:5] for k,v in S.items()},open('/tmp/b3d/cajas.json','w'))
    t0=time.time()
    for n in ns:
        f,x,y,w,h,k=S[n];limpia();M.clear();neutro(.8);luz((.72,.12,.5),2.5,.35,'#fff3e0')
        a=set(D.objects);f();e=D.objects.new('g',None);C.collection.objects.link(e)
        for o in list(D.objects):
            if o not in a and o.parent is None and o is not e:o.parent=e
        e.location=(-(x+w/2)/100,0,(y+h/2)/100)
        C.scene.render.threads=1;W=round(w*k);H=round(h*k);malla_cam(w,h,5,W,H)
        C.scene.render.threads_mode='FIXED';render(f'{SAL}/{n}.png',W,H,28 if not n.startswith('perro') else 40,True)
    print('listo',len(ns),time.time()-t0)
if __name__=='__main__':
    a=sys.argv[1:];i,n=(int(a[0]),int(a[1])) if a and a[0].isdigit() else (0,1)
    main(a if a and not a[0].isdigit() else sorted(S)[i::n])
