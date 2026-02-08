import { useEffect, useState, useRef } from 'react';

export interface GyroscopeData {
  alpha: number; // Z axis rotation (0-360)
  beta: number;  // X axis rotation (-180 to 180)
  gamma: number; // Y axis rotation (-90 to 90)
  isSupported: boolean;
  isPermissionGranted: boolean;
}

export function useGyroscope() {
  const [gyroData, setGyroData] = useState<GyroscopeData>({
    alpha: 0,
    beta: 0,
    gamma: 0,
    isSupported: false,
    isPermissionGranted: false,
  });

  const [error, setError] = useState<string | null>(null);
  const isListeningRef = useRef(false);

  useEffect(() => {
    // Check if device motion is supported
    const isSupported = 'DeviceOrientationEvent' in window;
    
    if (!isSupported) {
      setError('Device orientation not supported on this device');
      return;
    }

    setGyroData(prev => ({ ...prev, isSupported: true }));

    // Request permission for iOS 13+
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      (DeviceOrientationEvent as any).requestPermission()
        .then((permission: string) => {
          if (permission === 'granted') {
            setGyroData(prev => ({ ...prev, isPermissionGranted: true }));
            startListening();
          }
        })
        .catch((err: Error) => {
          setError(`Permission denied: ${err.message}`);
        });
    } else {
      // For non-iOS devices, start listening immediately
      setGyroData(prev => ({ ...prev, isPermissionGranted: true }));
      startListening();
    }

    return () => {
      if (isListeningRef.current) {
        window.removeEventListener('deviceorientation', handleDeviceOrientation);
        isListeningRef.current = false;
      }
    };
  }, []);

  const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
    setGyroData(prev => ({
      ...prev,
      alpha: event.alpha || 0,
      beta: event.beta || 0,
      gamma: event.gamma || 0,
    }));
  };

  const startListening = () => {
    if (!isListeningRef.current) {
      window.addEventListener('deviceorientation', handleDeviceOrientation);
      isListeningRef.current = true;
    }
  };

  const stopListening = () => {
    if (isListeningRef.current) {
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      isListeningRef.current = false;
    }
  };

  return {
    gyroData,
    error,
    startListening,
    stopListening,
  };
}

// Hook for parallax effect based on gyroscope
export function useParallaxEffect(intensity: number = 10) {
  const { gyroData } = useGyroscope();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Calculate parallax offset based on device orientation
    const x = (gyroData.gamma / 90) * intensity;
    const y = (gyroData.beta / 90) * intensity;

    setOffset({ x, y });
  }, [gyroData.gamma, gyroData.beta, intensity]);

  return offset;
}

// Hook for tilt effect
export function useTiltEffect(maxTilt: number = 15) {
  const { gyroData } = useGyroscope();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Calculate tilt based on device orientation
    const tiltX = (gyroData.beta / 180) * maxTilt;
    const tiltY = (gyroData.gamma / 90) * maxTilt;

    setTilt({ x: tiltX, y: tiltY });
  }, [gyroData.beta, gyroData.gamma, maxTilt]);

  return tilt;
}

// Hook for motion-based animation
export function useMotionAnimation() {
  const { gyroData } = useGyroscope();
  const [transform, setTransform] = useState('');

  useEffect(() => {
    const rotateX = (gyroData.beta / 180) * 30;
    const rotateY = (gyroData.gamma / 90) * 30;
    const rotateZ = (gyroData.alpha / 360) * 10;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
    );
  }, [gyroData.alpha, gyroData.beta, gyroData.gamma]);

  return transform;
}
