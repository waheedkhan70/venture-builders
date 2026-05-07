'use client';
import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Avatar,
  Divider,
  Button,
  Chip,
  Fade,
  Stack,
  alpha,
  useTheme
} from '@mui/material';
import { 
  ArrowBack, 
  Email, 
  Phone, 
  Business, 
  LocationOn, 
  CalendarToday, 
  Wc,
  Refresh,
  ErrorOutlined,
  AdminPanelSettings
} from '@mui/icons-material';
import { useUserStore } from '@/store/useUserStore';
import { ProfileSkeleton } from '@/components/common/Loading';
import { User } from '@/types';

export default function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const theme = useTheme();
  const router = useRouter();
  const { getUserById, loading, error } = useUserStore();
  const [user, setUser] = useState<User | null>(null);

  const loadData = async () => {
    const data = await getUserById(id);
    setUser(data);
  };

  useEffect(() => {
    loadData();
  }, [id, getUserById]);

  if (loading && !user) {
    return <ProfileSkeleton />;
  }

  if (error || (!user && !loading)) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <ErrorOutlined color="error" sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h5" color="error" gutterBottom>
          {error || 'User not found'}
        </Typography>
        <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => router.back()}>Go Back</Button>
          <Button variant="contained" startIcon={<Refresh />} onClick={loadData}>Retry</Button>
        </Box>
      </Box>
    );
  }

  if (!user) return null;

  return (
    <Fade in={!!user} timeout={600}>
      <Box>
        <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Button 
            startIcon={<ArrowBack />} 
            onClick={() => router.push('/dashboard/users')}
            sx={{ color: 'text.secondary' }}
          >
            Back to Users
          </Button>
          <Typography variant="h6" sx={{ fontWeight: 700, opacity: 0.8 }}>User Profile</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={3}>
              <Paper 
                elevation={0}
                sx={{ 
                  p: 4, 
                  textAlign: 'center',
                  borderRadius: 5,
                  position: 'relative',
                  overflow: 'hidden',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}
              >
                <Box 
                  sx={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    height: 100, 
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    opacity: 0.1
                  }} 
                />
                <Avatar 
                  src={user.image} 
                  sx={{ 
                    width: 140, 
                    height: 140, 
                    mx: 'auto', 
                    mb: 2, 
                    position: 'relative',
                    border: '4px solid white',
                    boxShadow: theme.shadows[3]
                  }} 
                />
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
                  {user.firstName} {user.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontWeight: 500 }}>
                  @{user.username}
                </Typography>
                <Chip 
                  label={user.role || 'User'} 
                  color="primary" 
                  size="small"
                  icon={<AdminPanelSettings fontSize="small" />}
                  sx={{ 
                    mt: 2, 
                    textTransform: 'capitalize', 
                    fontWeight: 600,
                    borderRadius: 1.5,
                    px: 1
                  }} 
                />
              </Paper>

              <Paper 
                elevation={0}
                sx={{ 
                  p: 3, 
                  borderRadius: 5,
                  bgcolor: alpha(theme.palette.primary.main, 0.03),
                  border: '1px dashed',
                  borderColor: alpha(theme.palette.primary.main, 0.2)
                }}
              >
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
                  Quick Summary
                </Typography>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Gender</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>{user.gender}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Birthday</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{user.birthDate}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">ID</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>#{user.id}</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 8 }}>
            <Paper 
              elevation={0}
              sx={{ 
                p: { xs: 3, md: 5 }, 
                borderRadius: 5,
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
              }}
            >
              <SectionTitle icon={<Wc color="primary" />} title="Personal Information" />
              <Grid container spacing={4}>
                <InfoItem icon={<Email color="action" />} label="Email Address" value={user.email} />
                <InfoItem icon={<Phone color="action" />} label="Phone Number" value={user.phone} />
                <InfoItem icon={<CalendarToday color="action" />} label="Date of Birth" value={user.birthDate} />
                <InfoItem icon={<Wc color="action" />} label="Gender" value={user.gender} capitalize />
              </Grid>

              <Divider sx={{ my: 5 }} />

              <SectionTitle icon={<Business color="secondary" />} title="Professional Details" />
              <Grid container spacing={4}>
                <InfoItem icon={<Business color="action" />} label="Company Name" value={user.company?.name} />
                <InfoItem icon={<Business color="action" />} label="Department" value={user.company?.department} />
                <InfoItem icon={<Business color="action" />} label="Job Title" value={user.company?.title} />
              </Grid>

              <Divider sx={{ my: 5 }} />

              <SectionTitle icon={<LocationOn sx={{ color: '#ff4b2b' }} />} title="Current Address" />
              <Grid container spacing={4}>
                <InfoItem 
                  fullWidth
                  icon={<LocationOn color="action" />} 
                  label="Primary Location" 
                  value={`${user.address?.address}, ${user.address?.city}, ${user.address?.state}`} 
                />
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
      <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'action.hover', display: 'flex' }}>
        {icon}
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 800 }}>{title}</Typography>
    </Box>
  );
}

function InfoItem({ icon, label, value, capitalize = false, fullWidth = false }: { icon: React.ReactNode, label: string, value: string | undefined, capitalize?: boolean, fullWidth?: boolean }) {
  return (
    <Grid size={{ xs: 12, sm: fullWidth ? 12 : 6 }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Box sx={{ mt: 0.5 }}>{icon}</Box>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, mb: 0.5, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {label}
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 600, textTransform: capitalize ? 'capitalize' : 'none', color: 'text.primary' }}>
            {value || 'N/A'}
          </Typography>
        </Box>
      </Box>
    </Grid>
  );
}
