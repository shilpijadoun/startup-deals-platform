'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth.store';
import api  from '@/lib/api';

export default function AuthInit() {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const init = async () => {
      try {
        const res = await api.get('/auth/me', {
          withCredentials: true,
        });
        setUser(res.data);
      } catch {

      }
    };

    init();
  }, []);

  return null;
}