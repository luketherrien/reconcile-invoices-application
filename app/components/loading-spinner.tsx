import { Box, CircularProgress, SxProps, Theme } from '@mui/material';

const containerStyles: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
};

export default function LoadingSpinner() {
  return (
    <Box sx={containerStyles}>
      <CircularProgress />
    </Box>
  );
}
