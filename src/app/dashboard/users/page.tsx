'use client';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { alpha, useTheme } from '@mui/material/styles';
import {
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  CircularProgress,
  Fade
} from '@mui/material';
import { Search, Visibility, Refresh, PeopleAltOutlined } from '@mui/icons-material';
import { useUserStore } from '@/store/useUserStore';
import { useRouter } from 'next/navigation';

export default function UsersPage() {
  const theme = useTheme();
  const { users, total, loading, fetchUsers, searchUsers } = useUserStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const loadData = useCallback(async () => {
    if (searchQuery) {
      await searchUsers(searchQuery, rowsPerPage, page * rowsPerPage);
    } else {
      await fetchUsers(rowsPerPage, page * rowsPerPage);
    }
  }, [fetchUsers, searchUsers, page, rowsPerPage, searchQuery]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setPage(0);
  };

  const handleRefresh = () => {
    loadData();
  };

  const userRows = useMemo(() => {
    return users.map((user) => (
      <TableRow 
        key={user.id} 
        hover 
        sx={{ 
          cursor: 'pointer',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': { 
            bgcolor: alpha(theme.palette.secondary.main, 0.04),
            transform: 'scale(1.002) translateX(4px)',
            boxShadow: 'inset 4px 0 0 ' + theme.palette.secondary.main
          }
        }} 
        onClick={() => router.push(`/dashboard/users/${user.id}`)}
      >
        <TableCell sx={{ py: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar 
              src={user.image} 
              sx={{ 
                width: 48, 
                height: 48, 
                border: '3px solid', 
                borderColor: 'background.paper',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                '.MuiTableRow-root:hover &': { transform: 'scale(1.1) rotate(5deg)' }
              }} 
            >
              {user.firstName[0]}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, opacity: 0.8 }}>
                @{user.username}
              </Typography>
            </Box>
          </Box>
        </TableCell>
        <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.875rem' }}>
          <Typography variant="body2" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.email}
          </Typography>
        </TableCell>
        <TableCell>
          <Chip 
            label={user.gender} 
            size="small" 
            sx={{ 
              textTransform: 'uppercase', 
              fontWeight: 800, 
              borderRadius: 2,
              fontSize: '0.65rem',
              letterSpacing: 0.5,
              px: 1,
              bgcolor: user.gender === 'female' ? alpha(theme.palette.secondary.main, 0.1) : alpha(theme.palette.primary.main, 0.1),
              color: user.gender === 'female' ? 'secondary.main' : 'primary.main',
              border: '1px solid',
              borderColor: 'transparent',
              '&:hover': { borderColor: 'currentColor' }
            }}
          />
        </TableCell>
        <TableCell sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.875rem' }}>{user.phone}</TableCell>
        <TableCell>
          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.company?.name}
          </Typography>
        </TableCell>
        <TableCell align="right">
          <Tooltip title="View Profile Details" arrow>
            <IconButton 
              size="small" 
              onClick={(e) => { e.stopPropagation(); router.push(`/dashboard/users/${user.id}`); }}
              sx={{ 
                color: 'secondary.main',
                bgcolor: alpha(theme.palette.secondary.main, 0.08),
                transition: 'all 0.2s',
                '&:hover': { bgcolor: 'secondary.main', color: 'white', transform: 'rotate(15deg)' }
              }}
            >
              <Visibility fontSize="small" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
    ));
  }, [users, router, theme.palette.primary.main, theme.palette.secondary.main]);

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{ 
            p: 1.5, 
            borderRadius: 3, 
            bgcolor: 'secondary.main', 
            color: 'white', 
            display: 'flex',
            boxShadow: '0 8px 16px -4px rgba(139, 92, 246, 0.4)'
          }}>
            <PeopleAltOutlined sx={{ fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 800 }}>
              Users Management
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              Oversee and manage platform users efficiently
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Refresh Data" arrow>
          <IconButton 
            onClick={handleRefresh} 
            disabled={loading}
            sx={{ 
              bgcolor: 'white', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              border: '1px solid',
              borderColor: 'divider',
              p: 1.5,
              '&:hover': { bgcolor: 'secondary.main', color: 'white', transform: 'rotate(180deg)' },
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>

      <Paper 
        elevation={0}
        sx={{ 
          mb: 5, 
          p: 2, 
          borderRadius: 5, 
          bgcolor: 'white',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          overflow: 'hidden'
        }}
      >
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by name, email, or username..."
          value={searchQuery}
          onChange={handleSearchChange}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'secondary.main', ml: 1 }} />
                </InputAdornment>
              ),
              sx: { 
                borderRadius: 4, 
                bgcolor: '#f8fafc',
                maxWidth: 600,
                '& fieldset': { border: 'none' },
                '&:hover': { bgcolor: '#f1f5f9' }
              }
            }
          }}
        />
      </Paper>

      <TableContainer 
        component={Paper} 
        elevation={0}
        sx={{ 
          position: 'relative', 
          minHeight: 400, 
          borderRadius: 4,
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 4px 25px rgba(0,0,0,0.05)',
          overflow: 'hidden'
        }}
      >
        {loading && (
          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.7)', zIndex: 10 }}>
            <CircularProgress color="secondary" />
          </Box>
        )}
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.03) }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>User Identity</TableCell>
              <TableCell sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>Contact Email</TableCell>
              <TableCell sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>Phone Number</TableCell>
              <TableCell sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>Organization</TableCell>
              <TableCell align="right" sx={{ fontWeight: 900, py: 3, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: 1.5, borderBottom: '2px solid', borderColor: alpha(theme.palette.secondary.main, 0.1) }}>Quick Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {userRows.length > 0 ? (
              userRows
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 15 }}>
                  <PeopleAltOutlined sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {loading ? 'Fetching users...' : 'No users found.'}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': {
              fontWeight: 600,
              color: 'text.secondary'
            }
          }}
        />
      </TableContainer>
    </Box>
  );
}
