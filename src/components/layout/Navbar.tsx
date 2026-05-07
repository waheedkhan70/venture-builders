'use client';
import { AppBar, Toolbar, Typography, IconButton, Avatar, Box, Menu, MenuItem, Tooltip, Divider } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Menu as MenuIcon, Logout, Person } from '@mui/icons-material';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { data: session } = useSession();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const router = useRouter();

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' });
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px) saturate(180%)',
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: '1px solid',
        borderColor: alpha('#e2e8f0', 0.6)
      }}
    >
      <Toolbar sx={{ minHeight: 70, px: { xs: 2, sm: 4 } }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 2, display: { sm: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <Box sx={{
            width: 32,
            height: 32,
            bgcolor: 'primary.main',
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)'
          }}>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 900, lineHeight: 1 }}>V</Typography>
          </Box>
          <Typography
            variant="h5"
            noWrap
            component="div"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: -0.5,
              fontSize: '1.25rem'
            }}
          >
            VENTURE BUILDERS
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="subtitle2" sx={{ lineHeight: 1.2, fontWeight: 700 }}>
              {session?.user?.name || 'Administrator'}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Premium Account
            </Typography>
          </Box>
          <Tooltip title="Account Settings" arrow>
            <IconButton onClick={handleMenu} sx={{
              p: 0.5,
              border: '2px solid',
              borderColor: alpha('#6366f1', 0.1),
              transition: 'all 0.2s',
              '&:hover': { borderColor: 'primary.main' }
            }}>
              <Avatar alt={session?.user?.name || ''} src={session?.user?.image || ''} sx={{ width: 38, height: 38 }} />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1.5,
                  borderRadius: 3,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  minWidth: 180,
                  p: 0.5
                }
              }
            }}
          >
            <MenuItem onClick={() => {
              handleClose();
              if (session?.user && (session.user as any).id) {
                router.push(`/dashboard/users/${(session.user as any).id}`);
              } else {
                router.push('/dashboard/users');
              }
            }} sx={{ borderRadius: 1.5, py: 1 }}>
              <Person fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>My Profile</Typography>
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem onClick={handleLogout} sx={{ borderRadius: 1.5, py: 1, color: 'error.main' }}>
              <Logout fontSize="small" sx={{ mr: 1.5 }} />
              <Typography variant="body2" sx={{ fontWeight: 700 }}>Sign Out</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
