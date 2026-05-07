'use client';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box, Divider, Typography, Paper } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Dashboard, People, Inventory, ChevronRight } from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';

const DRAWER_WIDTH = 260;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { text: 'Users', icon: <People />, path: '/dashboard/users' },
  { text: 'Products', icon: <Inventory />, path: '/dashboard/products' },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: 'background.paper', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ minHeight: 70 }} />
      <Box sx={{ px: 4, py: 4 }}>
        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.disabled', letterSpacing: 2, fontSize: '0.65rem' }}>
          NAVIGATION
        </Typography>
      </Box>
      <List sx={{ px: 2, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path));
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1.5 }}>
              <ListItemButton
                onClick={() => {
                  router.push(item.path);
                  onClose();
                }}
                sx={{
                  borderRadius: '16px',
                  py: 1.5,
                  px: 2.5,
                  bgcolor: isActive ? alpha('#6366f1', 0.08) : 'transparent',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  position: 'relative',
                  '&:hover': {
                    bgcolor: isActive ? alpha('#6366f1', 0.12) : alpha('#6366f1', 0.04),
                    color: 'primary.main',
                    transform: 'translateX(6px)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': isActive ? {
                    content: '""',
                    position: 'absolute',
                    left: -8,
                    top: '20%',
                    bottom: '20%',
                    width: 4,
                    bgcolor: 'primary.main',
                    borderRadius: '0 4px 4px 0',
                    boxShadow: '0 0 10px rgba(99, 102, 241, 0.5)'
                  } : {}
                }}
              >
                <ListItemIcon sx={{ 
                  color: 'inherit', 
                  minWidth: 40,
                  transition: 'transform 0.3s ease',
                  '.MuiListItemButton-root:hover &': { transform: 'scale(1.2)' }
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  slotProps={{ 
                    primary: { 
                      sx: { 
                        fontWeight: isActive ? 800 : 600, 
                        fontSize: '0.9rem',
                        letterSpacing: 0.2 
                      } 
                    } 
                  }}
                />
                {isActive && <ChevronRight fontSize="small" sx={{ opacity: 0.5 }} />}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Box sx={{ p: 3, mt: 'auto' }}>
        <Paper elevation={0} sx={{ p: 2, bgcolor: alpha('#6366f1', 0.05), borderRadius: 4, border: '1px solid', borderColor: alpha('#6366f1', 0.1) }}>
          <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', display: 'block', mb: 0.5 }}>PRO TIP</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, lineHeight: 1.4 }}>Use search filters to find products instantly.</Typography>
        </Paper>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none', boxShadow: 4 },
        }}
      >
        {drawerContent}
      </Drawer>
      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: '1px solid', borderColor: 'divider' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
