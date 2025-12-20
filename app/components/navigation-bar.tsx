'use client';

import { AppBar, Toolbar, Button, Box, SxProps, Theme } from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';

const buttonBoxStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 2,
};

const getButtonStyles = (isActive: boolean): SxProps<Theme> => ({
  bgcolor: isActive ? 'action.selected' : 'transparent',
});

interface Route {
  label: string;
  path: string;
}

const routes: Route[] = [
  { label: 'Orders', path: '/orders' },
  { label: 'Transactions', path: '/transactions' },
];

export default function NavigationBar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={buttonBoxStyles}>
          {routes.map((route) => (
            <Button
              key={route.path}
              color="inherit"
              onClick={() => router.push(route.path)}
              sx={getButtonStyles(pathname === route.path)}
            >
              {route.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
