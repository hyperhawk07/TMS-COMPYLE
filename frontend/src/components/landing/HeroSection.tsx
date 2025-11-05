import React from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Avatar,
  useTheme,
} from '@mui/material'
import {
  ArrowForward,
  PlayArrow,
  Star,
  TrendingUp,
  Group,
  Schedule,
} from '@mui/icons-material'
import { motion } from 'framer-motion'

interface HeroSectionProps {
  onStartClick: () => void
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartClick }) => {
  const theme = useTheme()

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="overline"
                  component="div"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontWeight: 600,
                    letterSpacing: 1,
                    mb: 2,
                  }}
                >
                  🚀 ENTERPRISE TEAM MANAGEMENT
                </Typography>

                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    lineHeight: 1.2,
                    mb: 3,
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  Streamline Your Teams.
                  <br />
                  <Box component="span" sx={{ color: '#FFD700' }}>
                    Simplify Your Management.
                  </Box>
                </Typography>

                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    mb: 4,
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    lineHeight: 1.6,
                  }}
                >
                  Transform your organization with AI-powered team management.
                  Track projects, automate tasks, resolve conflicts, and boost productivity
                  with our comprehensive enterprise platform.
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={onStartClick}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                      transform: 'translateY(-2px)',
                      boxShadow: 4,
                    },
                  }}
                >
                  Start Application
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrow />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Watch Demo
                </Button>
              </Box>

              {/* Trust Indicators */}
              <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} sx={{ color: '#FFD700', fontSize: 20 }} />
                  ))}
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    4.9/5 Rating
                  </Typography>
                </Box>

                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  |
                </Typography>

                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Trusted by 1000+ Organizations
                </Typography>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Content - Features Cards */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative' }}>
              {/* Floating Feature Cards */}
              {[
                {
                  icon: <Group />,
                  title: 'Team Collaboration',
                  description: 'Real-time chat and file sharing',
                  delay: 0.2,
                  position: { top: '0%', right: '10%' },
                },
                {
                  icon: <TrendingUp />,
                  title: 'Performance Analytics',
                  description: 'Track KPIs and progress',
                  delay: 0.4,
                  position: { top: '25%', left: '0%' },
                },
                {
                  icon: <Schedule />,
                  title: 'Smart Scheduling',
                  description: 'AI-powered conflict resolution',
                  delay: 0.6,
                  position: { top: '50%', right: '5%' },
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  style={{
                    position: 'absolute',
                    ...feature.position,
                    width: '200px',
                  }}
                >
                  <Paper
                    elevation={8}
                    sx={{
                      p: 2,
                      bgcolor: 'rgba(255, 255, 255, 0.95)',
                      color: 'text.primary',
                      borderRadius: 2,
                      backdropFilter: 'blur(10px)',
                      transform: 'rotate(-2deg)',
                      '&:hover': {
                        transform: 'rotate(0deg) scale(1.05)',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Avatar
                        sx={{
                          bgcolor: 'primary.main',
                          width: 32,
                          height: 32,
                          fontSize: 16,
                        }}
                      >
                        {feature.icon}
                      </Avatar>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Paper>
                </motion.div>
              ))}

              {/* Main Dashboard Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ marginTop: '100px' }}
              >
                <Paper
                  elevation={12}
                  sx={{
                    p: 3,
                    bgcolor: 'rgba(255, 255, 255, 0.98)',
                    borderRadius: 3,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff5f56' }} />
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ffbd2e' }} />
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#27ca3f' }} />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      dashboard.tms.company.com
                    </Typography>
                  </Box>

                  {/* Dashboard Mockup */}
                  <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ height: 8, bgcolor: 'grey.200', borderRadius: 1, mb: 1 }} />
                      <Box sx={{ height: 6, bgcolor: 'grey.100', borderRadius: 1, width: '80%' }} />
                    </Box>
                    <Box sx={{ width: 40, height: 40, bgcolor: 'primary.main', borderRadius: 1 }} />
                  </Box>

                  <Grid container spacing={1}>
                    {[1, 2, 3, 4].map((item) => (
                      <Grid item xs={6} key={item}>
                        <Box sx={{ p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                          <Box sx={{ height: 4, bgcolor: 'grey.200', borderRadius: 0.5, mb: 0.5 }} />
                          <Box sx={{ height: 6, bgcolor: 'primary.main', borderRadius: 0.5, width: '60%' }} />
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </motion.div>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default HeroSection