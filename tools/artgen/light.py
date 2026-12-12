import numpy as np, cv2
def shift(a,dx,dy):
    h,w=a.shape;o=np.zeros_like(a);xs=slice(max(0,dx),w+min(0,dx));xd=slice(max(0,-dx),w+min(0,-dx));ys=slice(max(0,dy),h+min(0,dy));yd=slice(max(0,-dy),h+min(0,-dy));o[ys,xs]=a[yd,xd];return o
def light(img,k=None,strength=1.0):
    """img: HxWx4 uint8 RGBA (straight alpha). Adds soft key light, rim light and contact shadow inside the silhouette."""
    rgb=img[...,:3].astype(np.float32)/255;a=img[...,3].astype(np.float32)/255
    h,w=a.shape;k=k or max(2,int(round(min(h,w)/90)))
    A=(a>0.5).astype(np.float32);Ae=cv2.erode(A,np.ones((3,3),np.uint8),iterations=max(1,k//2))
    # rim light from top-left (key) : interior pixels whose up-left neighbour region is empty
    rim=Ae*(1-shift(A,k,k));rim=cv2.GaussianBlur(rim,(0,0),k*0.6)*Ae
    # form shadow on bottom-right edges
    sh=Ae*(1-shift(A,-k*2,-k*2));sh=cv2.GaussianBlur(sh,(0,0),k*1.2)*Ae
    # broad soft shading: distance from top-left edge through blurred mask
    soft=cv2.GaussianBlur(A,(0,0),k*4)
    out=rgb.copy()
    out=out*(1-0.30*strength*sh[...,None])
    out=out+(1-out)*(0.42*strength*rim[...,None])
    out=out*(0.92+0.10*soft[...,None])
    # gentle saturation/contrast lift
    g=out.mean(axis=2,keepdims=True);out=np.clip(g+(out-g)*1.08,0,1)
    res=img.copy();res[...,:3]=np.clip(out*255+0.5,0,255).astype(np.uint8);return res
