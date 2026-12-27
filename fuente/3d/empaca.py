# Convierte los dibujos hechos en Blender (PNG) a WebP livianos y anota medidas en datos.json.
# Uso: python3 fuente/3d/empaca.py <carpeta con spr/ y esc/>
import sys,os,json,glob,time
from PIL import Image,ImageFilter,ImageChops
import numpy as np
B=sys.argv[1];AQUI=os.path.dirname(os.path.abspath(__file__));S=os.path.join(AQUI,'..','img3d');os.makedirs(S,exist_ok=True)
hechos=set()
cajas=json.load(open(B+'/cajas.json'));D={'spr':{},'esc':{},'salon':{}}
def g(im,n,q):
    o=f'{S}/{n}.webp';hechos.add(o)
    if not os.path.exists(o) or im.info.get('t',time.time())>os.path.getmtime(o):im.save(o,quality=q+6,method=4)
def marca(im,f):im.info['t']=os.path.getmtime(f);return im
for n,(x,y,w,h) in cajas.items():
    f=f'{B}/spr/{n}.png'
    if not os.path.exists(f):print('falta',n);continue
    im=Image.open(f).convert('RGBA');k=im.width/w;b=im.getchannel('A').point(lambda a:255 if a>3 else 0).getbbox();im=marca(im.crop(b),f) # sin margen vacío
    g(im,n,84);D['spr'][n]=[round(x+b[0]/k,1),round(y+b[1]/k,1),round(im.width/k,1),round(im.height/k,1)]
def circulo(b):cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2;return[round(cx),round(cy)],max(26,min(76,round(.5*max(b[2]-b[0],b[3]-b[1])+9)))
for n in['parque','granja','playa','mar','dormitorio','fiesta']:
    if not os.path.exists(f'{B}/esc/{n}.json'):print('falta',n);g(Image.open(f'{B}/esc/{n}.png').convert('RGB'),'e_'+n,82);D['esc'][n]={};continue
    A=marca(Image.open(f'{B}/esc/{n}.png').convert('RGB'),f'{B}/esc/{n}.png');g(A,'e_'+n,82);J=json.load(open(f'{B}/esc/{n}.json'));k=A.width/600;D['esc'][n]={}
    J.pop('alfombra',None) # se nota poco: blanco sobre lila
    for q,v in J.items():
        c0=v['caja'];caja=[int(c0[0]*k)+(4 if c0[0]>0 else 0),int(c0[1]*k)+(4 if c0[1]>0 else 0),int(c0[2]*k)-(4 if c0[2]<600 else 0),int(c0[3]*k)-(4 if c0[3]<450 else 0)];P=Image.open(f'{B}/esc/{n}-{q}.png').convert('RGB').crop(caja);d=ImageChops.difference(P,A.crop(caja)).convert('RGB');fu=np.asarray(d).max(2);m=Image.fromarray(fu).filter(ImageFilter.GaussianBlur(2)).point(lambda a:255 if a>7 else 0).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))
        b=m.point(lambda a:255 if a>2 else 0).getbbox();P.putalpha(m);P=marca(P.crop(b),f'{B}/esc/{n}-{q}.png');g(P,f'd_{n}_{q}',82)
        def ajusta(z):
            '''recorta el rectángulo del objeto a lo que de verdad cambia'''
            if not z:return z
            X0,Y0,X1,Y1=[int(t) for t in(max(0,z[0]*k-caja[0]),max(0,z[1]*k-caja[1]),z[2]*k-caja[0],z[3]*k-caja[1])];w=fu[Y0:Y1,X0:X1]>48;c=np.where(w.sum(0)>5)[0];r=np.where(w.sum(1)>5)[0]
            return z if not len(c) or not len(r) else[(caja[0]+X0+c[0])/k,(caja[1]+Y0+r[0])/k,(caja[0]+X0+c[-1])/k,(caja[1]+Y0+r[-1])/k]
        a_,b_=ajusta(v['a']['bb']),ajusta(v['b']['bb']);x=v['a']
        if x['c']:z=[x['c'],x['r']]
        elif a_ and b_:
            (p,r),(p2,r2)=circulo(a_),circulo(b_)
            if (p[0]-p2[0])**2+(p[1]-p2[1])**2>1600:z=[p,max(r,r2),p2]
            else:z=list(circulo([min(a_[0],b_[0]),min(a_[1],b_[1]),max(a_[2],b_[2]),max(a_[3],b_[3])]))
        else:z=list(circulo(a_ or b_))
        z={('fiesta','glaseado'):[[307,286],62],('playa','sombrilla'):[[116,214],84]}.get((n,q),z)
        D['esc'][n][q]={'z':z,'i':[round((caja[0]+b[0])/k,2),round((caja[1]+b[1])/k,2),round(P.width/k,2),round(P.height/k,2)]}
for n in['salon','dia','tarde','noche','salaA','salaN','lab1','lab2','lab3']:
    f=f'{B}/esc/g_{n}.png'
    if not os.path.exists(f):print('falta',n);continue
    im=Image.open(f);k=im.width/1760
    if n in('dia','tarde','noche'):
        b=im.getchannel('A').getbbox();im=im.crop((0,b[1],im.width,im.height));D['spr']['g_'+n]=[-240,round(-135+b[1]/k,1),1760,round(im.height/k,1)]
    else:im=im.convert('RGB');D['spr']['g_'+n]=[-240,-135,1760,990]
    g(marca(im,f),'g_'+n,80)
if os.path.exists(B+'/esc/g_salon.json'):D['salon']={k:[round(v['bb'][0]),round(v['bb'][1]),round(v['bb'][2]-v['bb'][0]),round(v['bb'][3]-v['bb'][1])] for k,v in json.load(open(B+'/esc/g_salon.json')).items()}
for f in glob.glob(S+'/*.webp'):
    if f not in hechos:os.remove(f)
json.dump(D,open(os.path.join(AQUI,'datos.json'),'w'),separators=(',',':'))
print(sum(os.path.getsize(f) for f in glob.glob(S+'/*.webp'))//1024,'KB',len(glob.glob(S+'/*.webp')))
for n,e in D['esc'].items():
    q=list(e.items())
    for i,(a,x) in enumerate(q):
        for b,y in q[i+1:]:
            for P in[p for p in(x['z'][0],*x['z'][2:])]:
                for Q in[p for p in(y['z'][0],*y['z'][2:])]:
                    h=((P[0]-Q[0])**2+(P[1]-Q[1])**2)**.5
                    if h<(x['z'][1]+y['z'][1])*.72:print('cerca',n,a,b,round(h),x['z'][1],y['z'][1])
