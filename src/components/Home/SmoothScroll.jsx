import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = ({ children, isStopped }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => 1 - Math.pow(1 - t, 4), 
      smoothWheel: true,
      smoothTouch: false,
      multiplier: 1, 
      lerp: 0.1,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onRaf);
    
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(onRaf);
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (isStopped) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isStopped]);

  return <>{children}</>;
};

export default SmoothScroll;
