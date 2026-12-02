window.addEventListener('DOMContentLoaded',()=>{
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  $('#year').textContent=new Date().getFullYear();
  if(window.lucide)lucide.createIcons();
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader=$('.loader');
  if(window.gsap&&!reduce){
    const count={v:0};gsap.to(count,{v:100,duration:1.25,ease:'power2.out',onUpdate:()=>$('.loader-count').textContent=String(Math.round(count.v)).padStart(2,'0')});
    gsap.to('.loader-line i',{width:'100%',duration:1.35,ease:'power2.inOut'});
    gsap.to(loader,{yPercent:-100,duration:.8,delay:1.45,ease:'power4.inOut',onComplete:()=>loader.remove()});
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-title .line-mask>span',{yPercent:115,opacity:0,duration:1.2,stagger:.15,ease:'power4.out',delay:1.65});
    gsap.from('.hero-meta,.hero-intro,.portrait-wrap,.hero-side,.hero-foot',{y:25,opacity:0,duration:.8,stagger:.12,ease:'power3.out',delay:1.9});
    $$('.reveal').forEach(el=>gsap.fromTo(el,{y:35,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
    gsap.to('.progress span',{width:'100%',ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.2}});
    gsap.to('.portrait-wrap',{y:-35,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    $$('.skill-row').forEach((el,i)=>gsap.from(el,{x:-30,opacity:0,duration:.65,delay:i*.04,scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
  }else{loader.remove();$$('.reveal').forEach(el=>el.style.opacity=1)}
  // Smooth scroll enhancement; native scroll remains the fallback.
  if(window.Lenis&&!reduce){const lenis=new Lenis({duration:1.15,smoothWheel:true});function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);if(window.gsap&&window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update);$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=$(a.getAttribute('href'));if(target){e.preventDefault();lenis.scrollTo(target,{offset:-10});}}));}
  const menu=$('.menu-toggle'),mobile=$('.mobile-menu');menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-label',open?'Close menu':'Open menu')});$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
  // Inverted prism cursor: a small four-point star that automatically contrasts
  // against every surface through mix-blend-mode:difference. Native cursor remains
  // available on touch devices and when reduced motion is requested.
  if(matchMedia('(pointer:fine)').matches&&!reduce){
    const cursor=$('.cursor-object');let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,frame;
    const move=e=>{x=e.clientX;y=e.clientY;cursor.classList.add('is-visible')};
    window.addEventListener('mousemove',move,{passive:true});
    window.addEventListener('mousedown',()=>cursor.classList.add('is-press'));
    window.addEventListener('mouseup',()=>cursor.classList.remove('is-press'));
    function follow(){rx+=(x-rx)*.22;ry+=(y-ry)*.22;cursor.style.left=rx+'px';cursor.style.top=ry+'px';frame=requestAnimationFrame(follow)}
    follow();
    $$('a,button,[role="button"]').forEach(el=>{
      el.addEventListener('mouseenter',()=>cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave',()=>cursor.classList.remove('is-hover'));
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);cursor.classList.remove('is-visible')}else follow()});
    $$('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;el.style.transform=`translate(${dx*.12}px,${dy*.12}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
  }
});
