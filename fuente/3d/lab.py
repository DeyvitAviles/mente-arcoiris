# Suelos vistos desde arriba para los tres laberintos
from gran import *
def lab(i):
    a,b,c=[('#8fd866','#9fe276','#7cc955'),('#eebb68','#f6ca80','#dfa752'),('#3b3f9a','#474cae','#30347f')][i]
    limpia();M.clear();neutro([.75,.72,.8][i],'#f2f5ff' if i<2 else '#a9b4ff');luz((.55,.45,.3),[2.2,2.1,1.9][i],.25,'#fff2dc' if i<2 else '#c9d2ff')
    c_=D.cameras.new('c');c_.type='ORTHO';c_.ortho_scale=VW/100;o=D.objects.new('c',c_);C.collection.objects.link(o);t=math.radians(72);o.location=(0,-60*math.cos(t),60*math.sin(t));o.rotation_euler=(math.pi/2-t,0,0);c_.clip_end=300;C.scene.camera=o
    caja((0,0,-.5),(40,40,1),Mt(a),.01);R=random.Random(i+3)
    for q in range(150):
        r=.25+R.random()*.9;bola((R.uniform(-9.5,9.5),R.uniform(-6,6),-.02),r,Mt(R.choice([b,b,c])),(1,.8,.12/r*.7),seg=40)
    pos=lambda x,y:((x-640)/100,(360-y)/100/math.sin(t))
    if i==0:
        for q in range(26):
            x=R.uniform(-230,1510);y=R.uniform(-130,850);fx,fy=pos(x,y)
            for k in range(5):bola((fx+.1*math.cos(k*1.257),fy+.1*math.sin(k*1.257),.1),.075,Mt(['#ff8fb0',BLA,'#ffe27a'][q%3]),(1,1,.5),seg=16)
            bola((fx,fy,.13),.06,Mt(NAR if q%3 else AMA),seg=14)
    if i==1:
        for q in range(34):bola((*pos(R.uniform(-230,1510),R.uniform(-130,850)),.03),R.uniform(.07,.17),P(R.choice(['#c98d45','#fbe0b0','#b9793a']),.5,.3),(1.2,1,.7),(0,0,R.random()*3),seg=20)
    if i==2:
        for q in range(30):
            o=G(lambda:o_estrella('#ffe27a',.1+R.random()*.08),(*pos(R.uniform(-230,1510),R.uniform(-130,850)),.1),1,(-math.pi/2,0,R.random()*3))
    C.scene.render.threads_mode='FIXED';C.scene.render.threads=1;render(f'/tmp/b3d/esc/g_lab{i+1}.png',VW,VH,20)
for a in sys.argv[1:]:lab(int(a))
