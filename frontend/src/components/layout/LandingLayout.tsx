import React from 'react'
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Language,
  Support,
  Info,
} from '@mui/icons-material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface LandingLayoutProps {
  children: React.ReactNode
}

const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleNavigation = (path: string) => {
    navigate(path)
    setMobileMenuOpen(false)
    handleMenuClose()
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar
        position="fixed"
        color="default"
        elevation={1}
        sx={{
          bgcolor: 'background.paper',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ py: 1 }}>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  cursor: 'pointer',
                }}
                onClick={() => handleNavigation('/')}
              >
                T.M.S
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  ml: 1,
                  color: 'text.secondary',
                  display: { xs: 'none', sm: 'block' },
                }}
              >
                Team Management System
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
              <Button
                color="inherit"
                onClick={() => handleNavigation('/')}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                Home
              </Button>
              <Button
                color="inherit"
                onClick={() => handleNavigation('/#features')}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                Features
              </Button>
              <Button
                color="inherit"
                onClick={() => handleNavigation('/#about')}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                About
              </Button>
              <Button
                color="inherit"
                onClick={() => handleNavigation('/#contact')}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                Contact
              </Button>
              <Button
                variant="contained"
                onClick={() => handleNavigation('/login')}
                sx={{ ml: 2 }}
              >
                Get Started
              </Button>
            </Box>

            {/* Mobile Menu Button */}
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleMobileMenuToggle}
              >
                {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </Box>
          </Toolbar>
        </Container>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <Box
            sx={{
              position: 'fixed',
              top: 64,
              left: 0,
              right: 0,
              bgcolor: 'background.paper',
              zIndex: theme.zIndex.appBar - 1,
              boxShadow: theme.shadows[4],
            }}
          >
            <Container maxWidth="lg">
              <Box sx={{ py: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  Home
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#features')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  Features
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#about')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  About
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#contact')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  Contact
                </Button>
                <Button
                  variant="contained"
                  onClick={() => handleNavigation('/login')}
                  sx={{ mt: 1 }}
                >
                  Get Started
                </Button>
              </Box>
            </Container>
          </Box>
        )}
      </AppBar>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, mt: 8 }}>
        {children}
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          bgcolor: 'grey.900',
          color: 'white',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Company Info */}
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                T.M.S
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Team Management System - Streamline your teams, simplify your management.
                Comprehensive enterprise platform for managing organizational teams, projects, and tasks.
              </Typography>
              <Typography variant="body2" color="grey.400">
                Version 1.0.0
              </Typography>
            </Grid>

            {/* Quick Links */}
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/login')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  Login
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#features')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  Features
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#about')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  About Us
                </Button>
                <Button
                  color="inherit"
                  onClick={() => handleNavigation('/#contact')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  Contact
                </Button>
              </Box>
            </Grid>

            {/* Support */}
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Support
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  color="inherit"
                  startIcon={<Support />}
                  onClick={() => handleNavigation('/support')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  Help Center
                </Button>
                <Button
                  color="inherit"
                  startIcon={<Info />}
                  onClick={() => handleNavigation('/docs')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  Documentation
                </Button>
                <Button
                  color="inherit"
                  startIcon={<Language />}
                  onClick={() => handleNavigation('/api')}
                  sx={{ justifyContent: 'flex-start', p: 0, textTransform: 'none' }}
                >
                  API Docs
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Box
            sx={{
              mt: 4,
              pt: 4,
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center',
            }}
          >
            <Typography variant="body2" color="grey.400">
              © {new Date().getFullYear()} T.M.S Development Team. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

export default LandingLayout