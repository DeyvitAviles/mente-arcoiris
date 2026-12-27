import bpy,math,random,sys
from mathutils import Vector
D=bpy.data;C=bpy.context
def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def srgb(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v)+(1,)
M={}
def mat(col,rug=.5,sss=0,emi=0,coat=0):
    k=(col,rug,sss,emi,coat)
    if k in M:return M[k]
    m=D.materials.new(col);m.use_nodes=True;b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=srgb(col);b.inputs['Roughness'].default_value=rug
    b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.12,.08,.06);b.inputs['Coat Weight'].default_value=coat
    if emi:b.inputs['Emission Color'].default_value=srgb(col);b.inputs['Emission Strength'].default_value=emi
    M[k]=m;return m
def fin(ob,m,padre=None,suave=True):
    ob.data.materials.append(m)
    if suave and hasattr(ob.data,'polygons'):
        for q in ob.data.polygons:q.use_smooth=True
    if padre:ob.parent=padre
    return ob
def bola(p,r,m,esc=(1,1,1),rot=(0,0,0),padre=None,seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=p,rotation=rot);o=C.object;o.scale=esc;return fin(o,m,padre)
def tubo(pts,r,m,padre=None,radios=None):
    cu=D.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=8;cu.use_fill_caps=True;cu.resolution_u=24;s=cu.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for i,q in enumerate(pts):
        b=s.bezier_points[i];b.co=q;b.handle_left_type=b.handle_right_type='AUTO'
        if radios:b.radius=radios[i]
    o=D.objects.new('t',cu);C.collection.objects.link(o);cu.materials.append(m);
    if padre:o.parent=padre
    return o
def junta(bolas,m,vox=.03,liso=6,padre=None):
    """une varias esferas en una sola forma blanda"""
    obs=[bola(p,1,m,e,ro) for p,e,ro in bolas]
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    C.view_layer.objects.active=obs[0];bpy.ops.object.join();o=C.object;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    a=o.modifiers.new('r','REMESH');a.mode='VOXEL';a.voxel_size=vox;a.use_smooth_shade=True;b=o.modifiers.new('s','SMOOTH');b.factor=.5;b.iterations=liso
    if padre:o.parent=padre
    return o
ARCO=['#f0342f','#ff8a14','#ffd21f','#38b84a','#2f8bf5','#8a48dc']
def pelo(o,n,largo,hijos=12,radio=.006,mi=1):
    bpy.ops.object.select_all(action='DESELECT');C.view_layer.objects.active=o;o.select_set(True)
    for md in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=md.name)
    md=o.modifiers.new('p','PARTICLE_SYSTEM');s=md.particle_system.settings;s.type='HAIR';s.count=n;s.hair_length=largo;s.hair_step=3;s.child_type='INTERPOLATED';s.rendered_child_count=hijos;s.child_percent=1
    s.root_radius=radio/.01*1.0;s.tip_radius=.2;s.radius_scale=.01;s.roughness_2=.03;s.clump_factor=.25;s.normal_factor=.02;s.tangent_factor=.006;s.render_step=2
    s.material=mi
    return s
def marca(n):
    '''anota a qué parte del perrito pertenece lo que se acaba de crear'''
    for o in D.objects:
        if o.type in('MESH','CURVE') and 'g' not in o:o['g']=n
def perro(saluda=True,gorro=False,conpelo=False,cara='a'):
    P=D.objects.new('perro',None);C.collection.objects.link(P)
    B=mat('#fffaf4',.75,.25);L=mat('#c9b2f2',.7,.2);N=mat('#1d1526',.12,0,0,1)
    cab=junta([((0,0,1.92),(.78,.68,.66),(0,0,0)),((.0,-.44,1.72),(.4,.34,.27),(0,0,0)),((-.3,-.3,1.66),(.32,.32,.28),(0,0,0)),((.3,-.3,1.66),(.32,.32,.28),(0,0,0)),((0,-.05,2.52),(.13,.13,.17),(.25,0,0)),((-.12,-.05,2.5),(.1,.1,.13),(.1,-.5,0)),((.12,-.05,2.5),(.1,.1,.13),(.1,.5,0))],B,.028,8,P)
    marca('cabeza')
    pts=[((0,.05,.72),(.52,.46,.62),(0,0,0)),((0,-.05,1.12),(.4,.36,.34),(0,0,0)),((-.42,-.0,.3),(.3,.4,.3),(0,0,0)),((.42,-.0,.3),(.3,.4,.3),(0,0,0)),((-.2,-.4,.42),(.16,.17,.42),(0,0,0)),((-.2,-.52,.1),(.2,.26,.13),(0,0,0)),((-.52,-.36,.12),(.21,.3,.15),(0,0,.4)),((.52,-.36,.12),(.21,.3,.15),(0,0,-.4))]
    if not saluda:pts+=[((.2,-.4,.42),(.16,.17,.42),(0,0,0)),((.2,-.52,.1),(.2,.26,.13),(0,0,0))]
    else:pts+=[((.2,-.44,.2),(.17,.2,.2),(0,0,0))]
    cu=junta(pts,B,.028,8,P);partes=[cab,cu];marca('cuerpo')
    if saluda:
        br=junta([((.44+.045*i,-.12-.025*i,1.02+.0575*i),(.165+.003*i,)*3,(0,0,0)) for i in range(12)]+[((.93,-.4,1.66),(.21,.19,.21),(0,0,0))],B,.028,6,P);partes.append(br)
        for a,b in [(0,0)]:bola((.95,-.585,1.64),.075,mat('#ff9db4',.5,.3),(1,.35,.9),(0,0,0),P)
        for i in range(3):bola((.86+.09*i,-.575,1.76-abs(i-1)*.02),.036,mat('#ff9db4',.5,.3),(1,.4,1),(0,0,0),P)
    marca('brazo')
    cola=junta([((.42+.05*i,.42-.005*i,.42+.065*i+.02*math.sin(i*.5)),(.15-.002*i,)*3,(0,0,0)) for i in range(12)],B,.028,10,P);partes.append(cola);marca('cola')
    or_=[]
    for s in(-1,1):
        or_.append(junta([((s*.7,.02,2.12),(.2,.2,.24),(0,0,0)),((s*.86,-.02,1.86),(.2,.15,.36),(0,s*-.18,0)),((s*.9,-.06,1.6),(.21,.14,.26),(0,0,0))],L,.028,24,P));marca('orejaI' if s<0 else 'orejaD')
        x=s*.29
        if cara in 'fpx':
            tubo([(x-.15,-.66,1.93),(x-.08,-.71,2.03),(x,-.725,2.065),(x+.08,-.71,2.03),(x+.15,-.66,1.93)],.032,N,P);marca('ojosF')
        if cara not in 'fp':
          bola((x,-.6,1.97),.185,N,(.88,.6,1.14),(0,0,s*.22),P)
          bola((x+.05,-.722,2.055),.056,mat('#ffffff',.2,0,2.5),(1,.4,1),(0,0,0),P);bola((x-.055,-.715,1.89),.027,mat('#ffffff',.2,0,2),(1,.4,1),(0,0,0),P);marca('ojos')
        bola((s*.5,-.6,1.735),.1,mat('#ff9fb6',.8,.2),(1.1,.3,.7),(0,0,s*.6),P)
        tubo([(s*.2,-.62,2.27),(s*.3,-.6,2.31),(s*.4,-.55,2.27)],.017,mat('#b8a3d9',.6),P);marca('cabeza')
    marca('cabeza')
    bola((0,-.8,1.835),.095,N,(1.15,.75,.8),(0,0,0),P)
    marca('cabeza')
    if cara not in 'cp':bola((0,-.735,1.60),.12,mat('#8f1f3f',.5),(1,.45,.85),(0,0,0),P);bola((0,-.79,1.565),.075,mat('#ff7f98',.35,.3),(1,.5,.75),(0,0,0),P);marca('boca')
    for s in(-1,1):tubo([(0,-.8,1.75),(s*.07,-.79,1.69),(s*.17,-.76,1.7),(s*.24,-.7,1.76)],.016,N,P)
    marca('cabeza')
    for i,k in enumerate(ARCO):
        bpy.ops.mesh.primitive_torus_add(major_radius=.40+.022*i,minor_radius=.052,major_segments=72,minor_segments=16,location=(0,-.05,1.37-.052*i),rotation=(.12,0,0));fin(C.object,mat(k,.55,.1),P)
    bola((0,-.6,1.02),.125,mat('#ffc21a',.22,0,0,1),(1,.3,1),(0,0,0),P)
    marca('cuerpo')
    if gorro:
        G=mat('#b9743a',.8)
        bola((0,.02,2.38),.66,G,(1,.95,.62),(0,0,0),P);bola((0,-.0,2.33),.72,mat('#8f5426',.8),(1.12,1.2,.14),(0,0,0),P);bola((0,0,2.8),.07,mat('#8f5426',.8),(1,1,1),(0,0,0),P)
    marca('gorro')
    if conpelo:
        def hm(col):
            m=D.materials.new('h');m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;n.clear();a=n.new('ShaderNodeBsdfDiffuse');b=n.new('ShaderNodeBsdfTranslucent');x=n.new('ShaderNodeMixShader');o=n.new('ShaderNodeOutputMaterial');e=n.new('ShaderNodeEmission');ad=n.new('ShaderNodeAddShader')
            for q in(a,b,e):q.inputs[0].default_value=srgb(col)
            e.inputs[1].default_value=.16;L.new(a.outputs[0],x.inputs[1]);L.new(b.outputs[0],x.inputs[2]);L.new(x.outputs[0],ad.inputs[0]);L.new(e.outputs[0],ad.inputs[1]);L.new(ad.outputs[0],o.inputs[0]);return m
        hb,hl=hm('#ffffff'),hm('#cdb6f7')
        for q in partes:q.data.materials.append(hb);pelo(q,5200,.04,16,.005,2)
        for q in or_:q.data.materials.append(hl);pelo(q,1800,.04,16,.005,2)
    return P
def arbol(p,k=1,col='#4fbf4a'):
    G=mat(col,.85,.1);R=random.Random(int(p[0]*100))
    o=junta([((0,0,2.0),(.7,.7,.62),(0,0,0)),((-.55,0,1.75),(.5,.5,.45),(0,0,0)),((.55,.0,1.75),(.5,.5,.45),(0,0,0)),((-.25,.0,2.4),(.5,.5,.45),(0,0,0)),((.32,0,2.35),(.48,.48,.45),(0,0,0))],G,.05,5);o.location=p;o.scale=(k,)*3
    t=tubo([(0,0,0),(.03,0,.7),(0,0,1.5)],.17,mat('#9a5f33',.8),None,[1.4,.9,1]);t.location=p;t.scale=(k,)*3
    for x,z in[(-.6,1.7),(-.15,2.45),(.3,1.85),(.6,2.05),(-.1,1.65)]:
        y=-.62 if abs(x)<.5 else -.42;bola((p[0]+x*k,p[1]+y*k,p[2]+z*k),.095*k,mat('#f0342f',.25,.1,0,1))
def nube(p,k=1):
    o=junta([((0,0,0),(.6,.45,.42),(0,0,0)),((-.6,0,-.1),(.42,.36,.3),(0,0,0)),((.6,0,-.08),(.46,.36,.32),(0,0,0)),((.22,0,.25),(.4,.36,.36),(0,0,0))],mat('#ffffff',.9,.4),.05,8);o.location=p;o.scale=(k,)*3
def flor(p,k,col):
    tubo([(p[0],p[1],p[2]),(p[0]+.02,p[1],p[2]+.3*k)],.025*k,mat('#2f9a48',.7));z=p[2]+.36*k
    for i in range(6):
        a=i*math.pi/3;bola((p[0]+.12*k*math.cos(a),p[1]-.03,z+.12*k*math.sin(a)),.085*k,mat(col,.6,.2),(1,.5,1),seg=20)
    bola((p[0],p[1]-.07*k,z),.075*k,mat('#ffc91f',.5),(1,.6,1),seg=20)
def cielo(arriba='#2f9cf5',abajo='#c8efff',fuerza=.75):
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;L=w.node_tree.links;bg=n.get('Background') or n.new('ShaderNodeBackground');out=next((x for x in n if x.type=='OUTPUT_WORLD'),None) or n.new('ShaderNodeOutputWorld');L.new(bg.outputs[0],out.inputs[0])
    t=n.new('ShaderNodeTexCoord');s=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');L.new(t.outputs['Generated'],s.inputs[0]);L.new(s.outputs['Z'],r.inputs[0]);L.new(r.outputs[0],bg.inputs[0]);e=r.color_ramp.elements;e[0].position=0;e[0].color=srgb(abajo);e[1].position=.42;e[1].color=srgb(arriba);bg.inputs[1].default_value=fuerza
def luz(rot,f,ang,col='#fff1d6'):
    l=D.lights.new('s','SUN');l.energy=f;l.angle=ang;l.color=srgb(col)[:3];o=D.objects.new('s',l);o.rotation_euler=rot;C.collection.objects.link(o)
def camara(p,mira,lente=50):
    c=D.cameras.new('c');c.lens=lente;o=D.objects.new('c',c);o.location=p;o.rotation_euler=(Vector(mira)-Vector(p)).to_track_quat('-Z','Y').to_euler();C.collection.objects.link(o);C.scene.camera=o;return o
def render(f,w,h,n=48,transp=False):
    s=C.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=n;s.cycles.use_adaptive_sampling=True;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=transp;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA' if transp else 'RGB';s.render.filepath=f;s.cycles_curves.shape='RIBBONS'
    bpy.ops.render.render(write_still=True)

def texto(t,cols,tam,f3,z0,borde=True,arco=0,espac=1.0):
    """título: cada letra con su color, contorno blanco y base morada"""
    f=D.fonts.load('/tmp/b3d/f.ttf');W=[];x=0
    for ch in t:
        cu=D.curves.new('l','FONT');cu.font=f;cu.body=ch if ch!=' ' else 'n';cu.size=tam;o=D.objects.new('l',cu);C.collection.objects.link(o);C.view_layer.update();w=o.dimensions.x*espac+tam*.055;D.objects.remove(o)
        W.append((ch,x,w if ch!=' ' else w*.55));x+=W[-1][2]
    n=0
    for ch,a,w in W:
        if ch==' ':continue
        u=(a+w/2-x/2)/(x/2)
        for off,ext,y,col in([(.0,.09,-.2,cols[n%6])]+([(.085*tam,.07,0,'#ffffff'),(.115*tam,.12,.16,'#6a35d0')] if borde else [])):
            cu=D.curves.new('l','FONT');cu.font=f;cu.body=ch;cu.size=tam;cu.align_x='CENTER';cu.extrude=ext;cu.offset=off;cu.bevel_depth=.03;cu.bevel_resolution=4;o=D.objects.new('l',cu);C.collection.objects.link(o)
            o.location=(a+w/2-x/2,f3+y+(0 if y<0 else(n%5)*.011),z0-arco*u*u);o.rotation_euler=(math.pi/2,u*arco*.55,0);cu.materials.append(mat(col,.28,.08,0,.6))
        if ch=='M' and borde:
            for col,y,h in[('#ffffff',-.08,.2),('#6a35d0',.04,.165)]:caja((a+w/2-x/2,f3+y,z0-arco*u*u+h*tam),(.42*tam,.14,.42*tam),mat(col,.28,.08,0,.6),.05)
        n+=1
def colina(p,e,col):
    return bola(p,1,mat(col,.95,.1),e,seg=96)
def prisma(ptsxz,y,g,m,p=(0,0,0),k=1,bis=.06):
    import bmesh
    me=D.meshes.new('p');bm=bmesh.new();fr=bm.faces.new([bm.verts.new((x,-g/2,z)) for x,z in ptsxz]);r=bmesh.ops.extrude_face_region(bm,geom=[fr]);bmesh.ops.translate(bm,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,g,0));bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);o=D.objects.new('p',me);C.collection.objects.link(o);me.materials.append(m);o.location=p;o.scale=(k,)*3;b=o.modifiers.new('b','BEVEL');b.width=bis;b.segments=6;b.limit_method='ANGLE';b.angle_limit=.4
    return o
def estrella(p,k,col,g=.35):
    q=[]
    for i in range(10):
        a=math.pi/2+i*math.pi/5;r=1 if i%2==0 else .54;q.append((r*math.cos(a),r*math.sin(a)))
    return prisma(q,0,g,mat(col,.3,.1,0,.6),p,k,.11)
def caja(p,e,m,bis=.08):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=C.object;o.scale=e;bpy.ops.object.transform_apply(location=False,scale=True);fin(o,m,None,False);b=o.modifiers.new('b','BEVEL');b.width=bis;b.segments=6
    for q in o.data.polygons:q.use_smooth=True
    return o
