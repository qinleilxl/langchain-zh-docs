const initialView = Object.freeze({ zoom:1, x:0, y:0 });
const minZoom = .5;
const maxZoom = 8;
const zoomStep = 1.25;
const panStep = 44;
const clamp = (value,min,max) => Math.min(max,Math.max(min,value));

/** Transform about the viewport center, or keep a chosen anchor under the pointer while zooming. */
export function adjustDiagramView(
  {zoom,x,y},
  {scale=1,dx=0,dy=0,anchorX=0,anchorY=0},
  {widthFraction=1,heightFraction=1} = {},
) {
  const nextZoom=clamp(zoom*scale,minZoom,maxZoom);
  const ratio=nextZoom/zoom;
  // Some of the diagram stays visible even after repeated pan operations.
  const maxX=.38+widthFraction*nextZoom*.4;
  const maxY=.38+heightFraction*nextZoom*.4;
  return {
    zoom:nextZoom,
    x:clamp(x*ratio+anchorX*(1-ratio)+dx,-maxX,maxX),
    y:clamp(y*ratio+anchorY*(1-ratio)+dy,-maxY,maxY),
  };
}

const keyboardActions = {
  ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right',
  '+':'zoom-in', '=':'zoom-in', '-':'zoom-out', '0':'reset', Home:'reset',
};

export function initializeDocumentationDiagrams(root=document) {
  for (const figure of root.querySelectorAll('.doc-diagram')) {
    const view=figure.querySelector('.doc-diagram-view');
    if (!view || view.hasAttribute('data-diagram-active')) continue;
    const stage=view.querySelector('.doc-diagram-stage');
    const controls=view.querySelector('.doc-diagram-controls');
    const modal=figure.querySelector('.doc-diagram-dialog');
    const img=stage.querySelector('img');
    const status=view.querySelector('[role=status]');
    const getButton=action=>controls.querySelector(`[data-diagram-action="${action}"]`);
    const expand=getButton('expand');
    const expandedAvailable=typeof modal.showModal==='function';
    if (!expandedAvailable) expand.hidden=true;

    let state=initialView;
    const pointers=new Map();
    const render = (announce=false) => {
      stage.style.setProperty('--diagram-transform',`translate(${state.x*100}%, ${state.y*100}%) scale(${state.zoom})`);
      getButton('zoom-in').disabled=state.zoom>=maxZoom;
      getButton('zoom-out').disabled=state.zoom<=minZoom;
      if (announce) status.textContent=`流程图缩放：${Math.round(state.zoom*100)}%`;
    };

    function apply(change,announce=false) {
      const w=view.clientWidth;
      const h=stage.clientHeight;
      if (!w || !h) return;
      const naturalWidth=Number(img.getAttribute('width'));
      const naturalHeight=Number(img.getAttribute('height'));
      const fit=modal.open ? Math.min(w/naturalWidth,h/naturalHeight) : Math.min(w/naturalWidth,1);
      state=adjustDiagramView(state,change,{
        widthFraction:Math.min(1,naturalWidth*fit/w),
        heightFraction:Math.min(1,naturalHeight*fit/h),
      });
      render(announce);
    }

    function toggleDialog() {
      if (!expandedAvailable) return;
      if (modal.open) {
        modal.close();
        return;
      }
      modal.append(view);
      modal.showModal();
      view.setAttribute('data-diagram-expanded','');
      expand.removeAttribute('aria-haspopup');
      expand.setAttribute('aria-label','退出全屏');
      expand.title='退出全屏';
      expand.focus({preventScroll:true});
    }

    modal.addEventListener('close',()=>{
      if (modal.open || view.parentNode!==modal) return;
      figure.insertBefore(view,modal);
      view.removeAttribute('data-diagram-expanded');
      expand.setAttribute('aria-haspopup','dialog');
      expand.setAttribute('aria-label','全屏查看');
      expand.title='全屏查看';
      expand.focus({preventScroll:true});
    });

    function run(action) {
      if (action==='expand') return toggleDialog();
      if (action==='reset') {
        state=initialView;
        return render(true);
      }
      if (action==='zoom-in') return apply({scale:zoomStep},true);
      if (action==='zoom-out') return apply({scale:1/zoomStep},true);
      const dx=panStep/(view.clientWidth||1);
      const dy=panStep/(stage.clientHeight||1);
      if (action==='up') apply({dy:-dy});
      if (action==='down') apply({dy});
      if (action==='left') apply({dx:-dx});
      if (action==='right') apply({dx});
    }

    controls.addEventListener('click',event=>{
      const button=event.target.closest('[data-diagram-action]');
      if (button && !button.disabled) run(button.dataset.diagramAction);
    });

    view.addEventListener('keydown',event=>{
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const action=keyboardActions[event.key];
      if (!action) return;
      event.preventDefault();
      run(action);
    });

    // Inline charts keep native vertical page scrolling and pinch-to-page-zoom.
    // Fullscreen takes over touch gestures so a chart can pan in both axes or pinch.
    view.addEventListener('pointerdown',event=>{
      if (event.button!==0 || !stage.contains(event.target) || pointers.size>=2) return;
      pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
      view.setPointerCapture(event.pointerId);
    });
    view.addEventListener('pointermove',event=>{
      const previous=pointers.get(event.pointerId);
      if (!previous) return;
      const next={x:event.clientX,y:event.clientY};
      pointers.set(event.pointerId,next);
      const {left,top}=view.getBoundingClientRect();
      const {clientWidth:width,clientHeight:height}=stage;
      if (!width || !height) return;
      view.setAttribute('data-diagram-dragging','');
      const other=[...pointers].find(([id])=>id!==event.pointerId)?.[1];
      if (!other) {
        apply({dx:(next.x-previous.x)/width,dy:(next.y-previous.y)/height});
        return;
      }
      const oldDistance=Math.hypot(previous.x-other.x,previous.y-other.y);
      const newDistance=Math.hypot(next.x-other.x,next.y-other.y);
      apply({
        scale:oldDistance>0 ? newDistance/oldDistance : 1,
        dx:(next.x-previous.x)/2/width,
        dy:(next.y-previous.y)/2/height,
        anchorX:((previous.x+other.x)/2-left)/width-.5,
        anchorY:((previous.y+other.y)/2-top)/height-.5,
      });
    });
    function releasePointer(event) {
      pointers.delete(event.pointerId);
      if (!pointers.size) view.removeAttribute('data-diagram-dragging');
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      view.addEventListener(type,releasePointer);
    }

    view.tabIndex=0;
    view.setAttribute('role','region');
    view.setAttribute('aria-label','可缩放与平移的流程图');
    view.setAttribute('data-diagram-active','');
    controls.hidden=false;
  }
}
