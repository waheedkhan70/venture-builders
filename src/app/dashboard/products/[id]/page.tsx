'use client';
import { useEffect, useState, use, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { alpha } from '@mui/material/styles';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Fade,
  Grow,
  useTheme
} from '@mui/material';
import {
  ArrowBack,
  ArrowBackIos,
  ArrowForwardIos,
  Inventory,
  LocalOffer,
  Refresh,
  ErrorOutlined
} from '@mui/icons-material';
import { useProductStore } from '@/store/useProductStore';
import { Inventory2Outlined } from '@mui/icons-material';

const ProductDetailImage = ({ src, title }: { src: string, title: string }) => {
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
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: 'text.disabled', py: 5 }}>
        <Inventory2Outlined sx={{ fontSize: 80 }} />
        <Typography variant="h6">Image not found</Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={imageUrl}
      alt={title}
      onError={() => setError(true)}
      sx={{
        maxHeight: '100%',
        maxWidth: '100%',
        objectFit: 'contain',
        transition: 'all 0.3s ease-in-out',
        animation: 'fadeIn 0.5s ease-in-out'
      }}
    />
  );
};
import { ProductSkeleton } from '@/components/common/Loading';
import { Product } from '@/types';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const router = useRouter();
  const theme = useTheme();
  const { getProductById, loading, error } = useProductStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const loadData = async () => {
    const data = await getProductById(id);
    setProduct(data);
  };

  useEffect(() => {
    loadData();
  }, [id, getProductById]);

  if (loading && !product) {
    return <ProductSkeleton />;
  }

  if (error || (!product && !loading)) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <ErrorOutlined color="error" sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h5" color="error" gutterBottom>
          {error || 'Product not found'}
        </Typography>
        <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => router.back()}>Go Back</Button>
          <Button variant="contained" startIcon={<Refresh />} onClick={loadData}>Retry</Button>
        </Box>
      </Box>
    );
  }

  if (!product) return null;

  const handleNextImage = () => {
    setActiveImage((prev) => (prev + 1) % product.images.length);
  };

  const handlePrevImage = () => {
    setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <Fade in={!!product} timeout={500}>
      <Box>
        <Box sx={{ mb: 3 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => router.push('/dashboard/products')}
            sx={{
              borderRadius: 3,
              px: 3,
              borderColor: alpha('#64748b', 0.2),
              color: 'text.secondary',
              '&:hover': { 
                borderColor: 'primary.main',
                color: 'primary.main',
                bgcolor: alpha('#6366f1', 0.04)
              }
            }}
          >
            Back to Products
          </Button>
        </Box>

        <Grid container spacing={4}>
          {/* Image Carousel Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                position: 'relative',
                bgcolor: '#f8fafc',
                border: '1px solid',
                borderColor: alpha(theme.palette.divider, 0.08),
                borderRadius: 6,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: { xs: 350, sm: 500 },
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  borderColor: 'primary.light',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.04)'
                }
              }}
            >
              <ProductDetailImage src={product.images[activeImage]} title={product.title} />
              {product.images.length > 1 && (
                <>
                  <IconButton
                    onClick={handlePrevImage}
                    sx={{
                      position: 'absolute',
                      left: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.7)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' }
                    }}
                  >
                    <ArrowBackIos fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={handleNextImage}
                    sx={{
                      position: 'absolute',
                      right: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.7)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' }
                    }}
                  >
                    <ArrowForwardIos fontSize="small" />
                  </IconButton>
                </>
              )}
            </Paper>
            <Box sx={{ 
              display: 'flex', 
              gap: 2, 
              mt: 3, 
              overflowX: 'auto', 
              pb: 2, 
              px: 1,
              '&::-webkit-scrollbar': { height: 6 }, 
              '&::-webkit-scrollbar-thumb': { bgcolor: alpha(theme.palette.divider, 0.2), borderRadius: 3 } 
            }}>
              {product.images.map((img: string, idx: number) => (
                <Grow in timeout={150 * idx} key={idx}>
                  <Box
                    component="img"
                    src={img?.startsWith('http') || img?.startsWith('data:') ? img : img?.startsWith('//') ? `https:${img}` : img?.startsWith('/') ? `https://cdn.dummyjson.com${img}` : `https://${img}`}
                    onClick={() => setActiveImage(idx)}
                    onError={(e: any) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/100x100/f1f5f9/6366f1?text=Err';
                    }}
                    sx={{
                      width: 90,
                      height: 90,
                      flexShrink: 0,
                      objectFit: 'contain',
                      cursor: 'pointer',
                      border: '2px solid',
                      borderColor: activeImage === idx ? 'primary.main' : 'transparent',
                      borderRadius: 3,
                      p: 1,
                      bgcolor: 'white',
                      boxShadow: activeImage === idx ? '0 10px 20px rgba(99, 102, 241, 0.15)' : 'none',
                      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      '&:hover': { transform: 'scale(1.1)', borderColor: 'primary.light' }
                    }}
                  />
                </Grow>
              ))}
            </Box>
          </Grid>

          {/* Product Details Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ pl: { md: 2 } }}>
              <Chip
                label={product.category}
                color="primary"
                variant="filled"
                sx={{
                  textTransform: 'capitalize',
                  mb: 2,
                  fontWeight: 600,
                  px: 1,
                  background: 'linear-gradient(45deg, #6366f1, #8b5cf6)'
                }}
              />
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
                {product.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Rating value={product.rating} precision={0.5} readOnly size="small" />
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  {product.rating} ({product.reviews?.length || 0} reviews)
                </Typography>
              </Box>

              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  mb: 5,
                  borderRadius: 5,
                  bgcolor: alpha(theme.palette.primary.main, 0.05),
                  border: '1px solid',
                  borderColor: alpha(theme.palette.primary.main, 0.1),
                  display: 'inline-block',
                  minWidth: 220
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  <Typography variant="h3" color="primary.dark" sx={{ fontWeight: 900 }}>
                    ₹{product.price.toLocaleString()}
                  </Typography>
                  {product.discountPercentage > 0 && (
                    <Typography component="span" variant="h6" sx={{ textDecoration: 'line-through', color: 'text.disabled', fontWeight: 600 }}>
                      ₹{(product.price / (1 - product.discountPercentage / 100)).toFixed(0)}
                    </Typography>
                  )}
                </Box>
                {product.discountPercentage > 0 && (
                  <Chip
                    label={`${product.discountPercentage}% DISCOUNT`}
                    size="small"
                    color="error"
                    sx={{ mt: 1.5, fontWeight: 800, borderRadius: 2, fontSize: '0.7rem' }}
                  />
                )}
              </Paper>

              <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary', fontSize: '1.05rem' }}>
                {product.description}
              </Typography>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 6 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'action.hover', display: 'flex' }}>
                      <Inventory color="primary" />
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Availability</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'action.hover', display: 'flex' }}>
                      <LocalOffer color="secondary" />
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Brand</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{product.brand}</Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Divider sx={{ mb: 4 }} />

              <Typography variant="h6" sx={{ mb: 3, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.primary' }}>
                <Box sx={{ width: 6, height: 24, bgcolor: 'primary.main', borderRadius: 1 }} />
                Product Specifications
              </Typography>
              <Grid container spacing={2}>
                <SpecCard label="SKU" value={product.sku} icon={<Inventory fontSize="small" />} />
                <SpecCard label="Weight" value={`${product.weight}g`} icon={<LocalOffer fontSize="small" />} />
                <SpecCard 
                  label="Dimensions" 
                  value={`${product.dimensions?.width} × ${product.dimensions?.height} × ${product.dimensions?.depth} cm`} 
                  icon={<Inventory fontSize="small" />}
                />
                <SpecCard label="Warranty" value={product.warrantyInformation} icon={<LocalOffer fontSize="small" />} />
                <SpecCard label="Shipping" value={product.shippingInformation} icon={<LocalOffer fontSize="small" />} />
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
}

function SpecCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 4,
          border: '1px solid',
          borderColor: alpha('#cbd5e1', 0.3),
          bgcolor: alpha('#f8fafc', 0.5),
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: 'primary.light',
            bgcolor: 'white',
            transform: 'translateX(4px)'
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ color: 'primary.main', display: 'flex', p: 1, borderRadius: 2, bgcolor: alpha('#6366f1', 0.1) }}>
            {icon}
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 0.5 }}>
              {label}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {value}
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
}
