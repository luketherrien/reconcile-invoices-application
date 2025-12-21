import { ReactNode } from 'react';
import { Box, Container, Alert, SxProps, Theme } from '@mui/material';
import NavigationBar from './navigation-bar';
import LoadingSpinner from './loading-spinner';

const errorContainerStyles: SxProps<Theme> = {
  mt: 4,
};

const contentContainerStyles: SxProps<Theme> = {
  mt: 3,
  mb: 3,
};

interface PageLayoutProps {
  loading: boolean;
  error: string | null;
  children: ReactNode;
}

export default function PageLayout({ loading, error, children }: PageLayoutProps) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Box>
        <NavigationBar />
        <Container sx={errorContainerStyles}>
          <Alert severity="error">{error}</Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      <NavigationBar />
      <Container sx={contentContainerStyles}>{children}</Container>
    </Box>
  );
}
