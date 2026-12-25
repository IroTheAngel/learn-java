import zipfile,struct,sys,io
z=zipfile.ZipFile(sys.argv[1]+r'\lib\ct.sym'); names=z.namelist()
mods={n.split('/')[1] for n in names if '/' in n}
got={}
for n in names:
    p=n.split('/',2)
    if len(p)==3 and 'G' in p[0] and p[1]=='java.base' and p[2].endswith('.sig'):
        c=p[2][:-4]
        if c=='module-info' or (c.startswith('java/') and not c.startswith(('java/security/','java/util/jar','java/util/zip','java/lang/module')) ) or c in('java/security/BasicPermission','java/security/Permission','java/security/Guard','java/net/URI','java/net/URL','java/security/PrivilegedAction','java/util/zip/ZipFile'): got[c]=z.read(n)
got['module-info']=open('build/base/classes/module-info.class','rb').read()
order=sorted(got); out=io.BytesIO(); out.write(struct.pack('>i',len(order)))
for c in order:
    b=c.replace('/','.').encode(); out.write(struct.pack('>H',len(b))+b+struct.pack('>i',len(got[c])))
for c in order: out.write(got[c])
open('build/lib.bin','wb').write(out.getvalue()); print(len(order),'classes',len(out.getvalue()))
