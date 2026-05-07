'use client';
import { Box, CircularProgress, Typography, Skeleton, Grid, Paper } from '@mui/material';

export const PageLoading = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', py: 10, gap: 2 }}>
    <CircularProgress size={40} />
    <Typography variant="body2" color="text.secondary">Loading data...</Typography>
  </Box>
);

export const ProfileSkeleton = () => (
  <Grid container spacing={3}>
    <Grid size={{ xs: 12, md: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Skeleton variant="circular" width={150} height={150} sx={{ mx: 'auto', mb: 2 }} />
        <Skeleton variant="text" width="60%" sx={{ mx: 'auto' }} />
        <Skeleton variant="text" width="40%" sx={{ mx: 'auto' }} />
      </Paper>
    </Grid>
    <Grid size={{ xs: 12, md: 8 }}>
      <Paper sx={{ p: 4 }}>
        <Skeleton variant="text" width="30%" height={32} sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid key={i} size={{ xs: 12, sm: 6 }}>
              <Skeleton variant="rectangular" height={50} sx={{ borderRadius: 1 }} />
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Grid>
  </Grid>
);

export const ProductSkeleton = () => (
  <Grid container spacing={4}>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton variant="rectangular" height={450} sx={{ borderRadius: 2 }} />
      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} variant="rectangular" width={80} height={80} sx={{ borderRadius: 1 }} />
        ))}
      </Box>
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton variant="text" width="20%" sx={{ mb: 2 }} />
      <Skeleton variant="text" width="80%" height={60} sx={{ mb: 1 }} />
      <Skeleton variant="text" width="40%" height={40} sx={{ mb: 3 }} />
      <Skeleton variant="rectangular" height={100} sx={{ mb: 4, borderRadius: 1 }} />
      <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 1 }} />
    </Grid>
  </Grid>
);
