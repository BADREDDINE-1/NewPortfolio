import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VantaWaves = () => {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    window.THREE = THREE;

    if (!window.VANTA) {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/vanta/dist/vanta.waves.min.js";
      script.async = true;
      script.onload = () => initVanta();
      document.body.appendChild(script);

      return () => {
        if (vantaEffect.current) {
          vantaEffect.current.destroy();
        }
        if (script.parentNode) {
          document.body.removeChild(script);
        }
      };
    } else {
      initVanta();
    }

    function initVanta() {
      if (!vantaEffect.current && vantaRef.current) {
        vantaEffect.current = window.VANTA.WAVES({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 50.0,
          minWidth: 50.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x010213,
          backgroundColor: 0x000000,
          waveColor: 0xcfdfff,
          shininess: 25,
          waveHeight: 12,
          waveSpeed: 0.5,
          zoom: 0.7,
          size: 1.1
        });
      }
    }

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  return (
    <div 
      ref={vantaRef} 
      style={{ 
        width: "100%", 
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -2
      }} 
    />
  );
};

export default VantaWaves;