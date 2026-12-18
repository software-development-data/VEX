// Align the final actor origin to the output pixel grid, without rounding physics/camera state.
export function alignSpriteOrigin100(ctx,x,y){
 const t=ctx.getTransform(),px=t.a*x+t.c*y+t.e,py=t.b*x+t.d*y+t.f;
 t.e+=Math.round(px)-px;t.f+=Math.round(py)-py;ctx.setTransform(t);
}
