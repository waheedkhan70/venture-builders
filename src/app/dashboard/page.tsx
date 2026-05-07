'use client';
import { Typography, Grid, Paper, Box, Button, alpha, useTheme, Fade, Grow } from '@mui/material';
import { useSession } from 'next-auth/react';
import { People, Inventory, TrendingUp, ArrowForward } from '@mui/icons-material';
import Link from 'next/link';

export default function DashboardPage() {
  const { data: session } = useSession();
  const theme = useTheme();

  const stats = [
    { label: 'Total Users', value: '1,250', icon: <People />, color: theme.palette.primary.main, link: '/dashboard/users' },
    { label: 'Products', value: '450', icon: <Inventory />, color: theme.palette.secondary.main, link: '/dashboard/products' },
    { label: 'Revenue', value: '₹10,25,450', icon: <TrendingUp />, color: theme.palette.success.main, link: '#' },
  ];

  return (
    <Box>
      <Fade in timeout={800}>
        <Box sx={{ mb: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, letterSpacing: -1 }}>
            Welcome back, {session?.user?.name?.split(' ')[0]}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500, fontSize: '1.1rem' }}>
            Here is what's happening with your projects today.
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={stat.label}>
            <Grow in timeout={200 * (index + 1)}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  borderRadius: 5,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    borderColor: stat.color,
                    boxShadow: `0 10px 40px ${alpha(stat.color, 0.1)}`
                  }
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: alpha(stat.color, 0.1),
                    color: stat.color,
                    display: 'flex',
                    boxShadow: `0 0 20px ${alpha(stat.color, 0.05)}`
                  }}
                >
                  {stat.icon}
                </Box>
                <Box>
                  <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1.5, display: 'block', mb: 0.5 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>
                    {stat.value}
                  </Typography>
                </Box>
              </Paper>
            </Grow>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 8 }}>
        <Typography variant="h5" sx={{ mb: 4, fontWeight: 800, letterSpacing: -0.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          Quick Actions
          <Box component="span" sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: 'primary.main' }} />
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              component={Link}
              href="/dashboard/users"
              variant="contained"
              size="large"
              startIcon={<People />}
              endIcon={<ArrowForward />}
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.5,
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)',
                background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                  boxShadow: '0 6px 20px rgba(0,118,255,0.23)',
                }
              }}
            >
              Manage Users
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              component={Link}
              href="/dashboard/products"
              variant="outlined"
              size="large"
              startIcon={<Inventory />}
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.5,
                fontWeight: 700,
                textTransform: 'none',
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.05)
                }
              }}
            >
              Browse Products
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Decorative background element */}
      <Box
        sx={{
          position: 'fixed',
          bottom: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
          zIndex: -1
        }}
      />
    </Box>
  );
}
