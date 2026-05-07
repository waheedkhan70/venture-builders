'use client';
import { useState, useEffect } from 'react';
import { Box, Toolbar, CircularProgress } from '@mui/material';
import { useSession } from 'next-auth/react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { useAuthStore } from '@/store/useAuthStore';
import { AuthUser, CustomSession } from '@/types';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data, status } = useSession();
  const session = data as CustomSession | null;
  const setAuth = useAuthStore(state => state.setAuth);

  useEffect(() => {
    if (session?.user && session.accessToken) {
      setAuth(session.user, session.accessToken);
    }
  }, [session, setAuth]);

  if (status === 'loading') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        minHeight: '100vh', 
        bgcolor: '#f8fafc',
        backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}
    >
      <Navbar onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          width: { sm: `calc(100% - 260px)` },
        }}
      >
        <Toolbar sx={{ mb: 1 }} />
        {children}
      </Box>
    </Box>
  );
}
