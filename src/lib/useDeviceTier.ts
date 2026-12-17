import { useEffect, useState } from 'react';

export type DeviceTier = 'low' | 'high';

export interface DeviceProfile {
  isMobile: boolean;
  tier: DeviceTier;
  reducedMotion: boolean;
}

function detectDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return { isMobile: false, tier: 'high', reducedMotion: false };
  }

  const isMobile =
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(pointer: coarse)').matches;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g';

  const isLowEnd =
    reducedMotion || saveData || slowNet || cores <= 4 || memory <= 3;

  return {
    isMobile,
    tier: isLowEnd ? 'low' : 'high',
    reducedMotion,
  };
}

export function useDeviceTier(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(() => detectDeviceProfile());

  useEffect(() => {
    const update = () => setProfile(detectDeviceProfile());
    update();
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqMobile.addEventListener('change', update);
    mqMotion.addEventListener('change', update);
    return () => {
      mqMobile.removeEventListener('change', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  return profile;
}
