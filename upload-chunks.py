import subprocess,json,base64,pathlib,hashlib,concurrent.futures
BASE=pathlib.Path.home()/"workspace/professor-pwa"; CH=80000
jobs=[]
for src in ["video/videoaula-01-tcp-ip-camadas.mp4","app.js"]:
    data=(BASE/src).read_bytes()
    for i in range(0,len(data),CH):
        jobs.append((src,i//CH,data[i:i+CH]))
def up(job):
    src,idx,data=job
    args={"xVercelDigest":hashlib.sha1(data).hexdigest(),"contentLength":len(data),
          "requestBody":base64.b64encode(data).decode()}
    for a in range(3):
        r=subprocess.run(["/opt/hatch/bin/vercel","call-tool","--name","upload_file",
                          "--arguments-json",json.dumps(args)],capture_output=True,text=True)
        if '"isError":true' not in r.stdout and r.returncode==0:
            return (src,idx,True,r.stdout[:200])
    return (src,idx,False,r.stdout[:500])
# test first
print(up(jobs[1]))
fails=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    for n,(src,idx,ok,msg) in enumerate(ex.map(up,jobs),1):
        if not ok: fails.append((src,idx,msg))
        if n%30==0: print(n,"/",len(jobs),flush=True)
print("fails",fails[:5],"total fails",len(fails))
