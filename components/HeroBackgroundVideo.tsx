/**
 * Decorative calming background video for the homepage hero (server component,
 * so the homepage stays statically prerendered).
 * The poster <picture> is the LCP image. The <video> is in the initial HTML with
 * no source and preload="none", so it downloads nothing until the inline script
 * adds the sources after the window load event. The script picks the smaller
 * mobile files on narrow screens and skips the video entirely when the visitor
 * prefers reduced motion or has Data Saver on (the poster then stays visible).
 * Same lazy-load approach as the Reload Renewables hero.
 */
export function HeroBackgroundVideo() {
  const script = "(function(){var v=document.getElementById('hero-bg-video');if(!v)return;var rm=window.matchMedia('(prefers-reduced-motion: reduce)');var c=navigator.connection;function skip(){return rm.matches||(c&&c.saveData);}function start(){if(skip()||v.getAttribute('data-loaded'))return;v.setAttribute('data-loaded','1');var m=window.matchMedia('(max-width: 767px)').matches;var s1=document.createElement('source');s1.src=m?'/hero/hero-sleep-mobile.webm':'/hero/hero-sleep.webm';s1.type='video/webm';var s2=document.createElement('source');s2.src=m?'/hero/hero-sleep-mobile.mp4':'/hero/hero-sleep.mp4';s2.type='video/mp4';v.appendChild(s1);v.appendChild(s2);v.muted=true;v.defaultMuted=true;v.load();var p=v.play();if(p&&p.catch)p.catch(function(){});}function idle(){if(skip())return;if(window.requestIdleCallback)window.requestIdleCallback(start,{timeout:2000});else setTimeout(start,300);}if(document.readyState==='complete')idle();else window.addEventListener('load',idle,{once:true});rm.addEventListener&&rm.addEventListener('change',function(){if(rm.matches){v.pause();}else{start();}});})();";

  return (
    <div className="hero-video-bg absolute inset-0 overflow-hidden" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero/hero-poster-mobile.webp" type="image/webp" />
        <source media="(max-width: 767px)" srcSet="/hero/hero-poster-mobile.jpg" type="image/jpeg" />
        <source srcSet="/hero/hero-poster.webp" type="image/webp" />
        <img
          src="/hero/hero-poster.jpg"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        id="hero-bg-video"
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster="/hero/hero-poster-mobile.webp"
        tabIndex={-1}
        aria-hidden="true"
        disablePictureInPicture
      />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      {/* Soft dark overlay (same idea as the Reload Renewables hero) so the headline and buttons stay readable */}
      <div className="hero-video-overlay absolute inset-0" />
    </div>
  );
}
