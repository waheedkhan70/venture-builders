'use client';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { alpha } from '@mui/material/styles';
import {
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Pagination,
  Rating,
  Chip,
  CircularProgress,
  IconButton,
  Tooltip,
  Paper,
  Fade,
  Grow,
  useTheme
} from '@mui/material';
import { Search, FilterList, Refresh, Inventory2Outlined } from '@mui/icons-material';
import { useProductStore } from '@/store/useProductStore';
import { useRouter } from 'next/navigation';

const ProductImage = ({ src, title }: { src: string, title: string }) => {
  const [error, setError] = useState(false);
  
  const imageUrl = useMemo(() => {
    if (!src) return '';
    if (src.startsWith('http') || src.startsWith('data:')) return src;
    if (src.startsWith('//')) return `https:${src}`;
    if (src.startsWith('/')) return `https://cdn.dummyjson.com${src}`;
    return `https://${src}`;
  }, [src]);

  if (error || !src) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, color: 'text.disabled' }}>
        <Inventory2Outlined sx={{ fontSize: 40 }} />
        <Typography variant="caption" sx={{ fontWeight: 600 }}>Image not found</Typography>
      </Box>
    );
  }

  return (
    <CardMedia
      component="img"
      src={imageUrl}
      alt={title}
      onError={() => setError(true)}
      sx={{ 
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '85%',
        height: '85%',
        objectFit: 'contain', 
        filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))',
        transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        '.MuiCard-root:hover &': { transform: 'translate(-50%, -50%) scale(1.15)' }
      }}
    />
  );
};

export default function ProductsPage() {
  const theme = useTheme();
  const { 
    products, 
    total, 
    loading, 
    categories, 
    fetchProducts, 
    searchProducts, 
    fetchByCategory, 
    fetchCategories 
  } = useProductStore();
  
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const router = useRouter();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const loadData = useCallback(async () => {
    const skip = (page - 1) * rowsPerPage;
    if (searchQuery) {
      await searchProducts(searchQuery, rowsPerPage, skip);
    } else if (selectedCategory !== 'all') {
      await fetchByCategory(selectedCategory, rowsPerPage, skip);
    } else {
      await fetchProducts(rowsPerPage, skip);
    }
  }, [fetchProducts, searchProducts, fetchByCategory, page, rowsPerPage, searchQuery, selectedCategory]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setSelectedCategory('all');
    setPage(1);
  };

  const handleCategoryChange = (event: any) => {
    setSelectedCategory(event.target.value as string);
    setSearchQuery('');
    setPage(1);
  };

  const productCards = useMemo(() => {
    return products.map((product, index) => (
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
        <Grow in timeout={100 * (index % 8)}>
          <Card 
            elevation={0}
            sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              borderRadius: 5,
              border: '1px solid',
              borderColor: alpha(theme.palette.divider, 0.08),
              overflow: 'hidden',
              bgcolor: 'background.paper',
              position: 'relative',
              '&:hover': { 
                transform: 'translateY(-10px)', 
                cursor: 'pointer',
                borderColor: 'primary.light',
                boxShadow: '0 20px 40px rgba(99, 102, 241, 0.12)',
                zIndex: 2
              } 
            }}
            onClick={() => router.push(`/dashboard/products/${product.id}`)}
          >
            <Box sx={{ 
              position: 'relative', 
              pt: '85%', 
              bgcolor: '#f8fafc', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              overflow: 'hidden',
              m: 1,
              borderRadius: 4
            }}>
              <ProductImage src={product.thumbnail} title={product.title} />
              <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                <Chip 
                  label={`${product.discountPercentage}% OFF`} 
                  size="small" 
                  color="error" 
                  sx={{ 
                    fontWeight: 800, 
                    borderRadius: 2, 
                    fontSize: '0.65rem',
                    boxShadow: '0 4px 10px rgba(239, 68, 68, 0.3)',
                    border: 'none'
                  }} 
                />
              </Box>
            </Box>
            <CardContent sx={{ flexGrow: 1, p: 2.5, pt: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Chip 
                  label={product.category} 
                  size="small" 
                  sx={{ 
                    textTransform: 'capitalize', 
                    fontSize: '0.65rem', 
                    fontWeight: 700,
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    color: 'primary.main',
                    borderRadius: 1.5
                  }} 
                />
                <Typography variant="h6" color="primary.dark" sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                  ₹{product.price.toLocaleString()}
                </Typography>
              </Box>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 1, 
                  fontSize: '0.95rem', 
                  lineHeight: 1.3,
                  height: '2.6rem',
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  color: 'text.primary'
                }}
              >
                {product.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 'auto' }}>
                <Rating value={product.rating} precision={0.5} size="small" readOnly sx={{ fontSize: '0.9rem' }} />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>{product.rating}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grow>
      </Grid>
    ));
  }, [products, router, theme.palette.primary.main]);

  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <Box sx={{ 
            p: 1.5, 
            borderRadius: 3, 
            bgcolor: 'primary.main', 
            color: 'white', 
            display: 'flex',
            boxShadow: '0 8px 16px -4px rgba(99, 102, 241, 0.4)'
          }}>
            <Inventory2Outlined sx={{ fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ color: 'text.primary' }}>
              Products Catalog
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              Manage and explore your inventory with ease
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Refresh Data" arrow>
          <IconButton 
            onClick={() => loadData()} 
            disabled={loading}
            sx={{ 
              bgcolor: 'white', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              border: '1px solid',
              borderColor: 'divider',
              p: 1.5,
              '&:hover': { bgcolor: 'primary.main', color: 'white', transform: 'rotate(180deg)' },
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
          p: 2, 
          mb: 6, 
          borderRadius: 5, 
          bgcolor: 'white',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          overflow: 'hidden'
        }}
      >
        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <TextField
              fullWidth
              placeholder="Search products by title, brand, or category..."
              value={searchQuery}
              onChange={handleSearchChange}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: 'primary.main', ml: 1 }} />
                    </InputAdornment>
                  ),
                  sx: { 
                    borderRadius: 4, 
                    bgcolor: '#f8fafc',
                    '& fieldset': { border: 'none' },
                    '&:hover': { bgcolor: '#f1f5f9' }
                  }
                }
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FormControl fullWidth>
              <Select
                value={selectedCategory}
                onChange={handleCategoryChange}
                displayEmpty
                sx={{ 
                  borderRadius: 4, 
                  bgcolor: '#f8fafc',
                  '& fieldset': { border: 'none' },
                  '&:hover': { bgcolor: '#f1f5f9' }
                }}
                startAdornment={
                  <InputAdornment position="start">
                    <FilterList sx={{ ml: 1, color: 'primary.main' }} />
                  </InputAdornment>
                }
              >
                <MenuItem value="all">All Categories</MenuItem>
                {categories.map((cat: any) => (
                  <MenuItem key={cat.slug} value={cat.slug} sx={{ textTransform: 'capitalize' }}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ position: 'relative', minHeight: 400 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 15 }}>
            <CircularProgress size={60} thickness={4} />
          </Box>
        ) : (
          <Fade in timeout={800}>
            <Box>
              <Grid container spacing={3}>
                {productCards.length > 0 ? productCards : (
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ py: 10, textAlign: 'center' }}>
                      <Inventory2Outlined sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
                      <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 600 }}>
                        No products found matching your criteria.
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>

              {total > rowsPerPage && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8, mb: 4 }}>
                  <Pagination 
                    count={Math.ceil(total / rowsPerPage)} 
                    page={page} 
                    onChange={handlePageChange} 
                    color="primary" 
                    size="large"
                    showFirstButton 
                    showLastButton
                    sx={{
                      '& .MuiPaginationItem-root': {
                        fontWeight: 700,
                        borderRadius: 2
                      }
                    }}
                  />
                </Box>
              )}
            </Box>
          </Fade>
        )}
      </Box>
    </>
  );
}
