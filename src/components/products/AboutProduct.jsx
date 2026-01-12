import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Stack
} from '@mui/material';
import {
  CheckCircle,
  Nature,
  VerifiedUser,
  LocalShipping,
  Autorenew
} from '@mui/icons-material';

const specifications = [
  { label: 'Brand', value: 'Premium Brand' },
  { label: 'Material', value: 'High Quality Cotton Blend' },
  { label: 'Country of Origin', value: 'India' },
  { label: 'Care Instructions', value: 'Machine Washable' },
  { label: 'Package Contents', value: '1 Unit' },
  { label: 'Model Number', value: 'PRD-2024-001' }
];

const highlights = [
  'Premium quality material for lasting durability',
  'Elegant design suitable for all occasions',
  'Comfortable fit with modern styling',
  'Easy care and maintenance',
  'Certified authentic product'
];

const AboutProduct = ({ product }) => {
  return (
    <Box sx={{ mt: 6 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#0f1111' }}>
        About this item
      </Typography>

      <Stack component="ul" spacing={1.5} sx={{ pl: 2, mb: 4 }}>
        {highlights.map((item, index) => (
          <Stack key={index} direction="row" component="li" gap={1.5}>
            <CheckCircle sx={{ color: '#067d62', fontSize: 18, mt: 0.3 }} />
            <Typography sx={{ fontSize: 14 }}>{item}</Typography>
          </Stack>
        ))}
      </Stack>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Product Description
      </Typography>
      <Typography sx={{ fontSize: 14, mb: 4 }}>
        {product.description}
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Technical Details
      </Typography>

      <Table sx={{ maxWidth: 500, mb: 4 }}>
        <TableBody>
          {specifications.map((spec) => (
            <TableRow key={spec.label}>
              <TableCell sx={{ fontWeight: 600, bgcolor: '#f3f3f3' }}>
                {spec.label}
              </TableCell>
              <TableCell>{spec.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Product Safety & Quality Assurance
      </Typography>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', p: 3 }}>
        <Stack alignItems="center">
          <VerifiedUser sx={{ fontSize: 40, color: '#067d62' }} />
          <Typography fontSize={12}>100% Authentic</Typography>
        </Stack>
        <Stack alignItems="center">
          <LocalShipping sx={{ fontSize: 40, color: '#1976d2' }} />
          <Typography fontSize={12}>Safe Packaging</Typography>
        </Stack>
        <Stack alignItems="center">
          <Autorenew sx={{ fontSize: 40, color: '#ff9800' }} />
          <Typography fontSize={12}>Easy Returns</Typography>
        </Stack>
        <Stack alignItems="center">
          <Nature sx={{ fontSize: 40, color: '#4caf50' }} />
          <Typography fontSize={12}>Eco Friendly</Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default AboutProduct;
