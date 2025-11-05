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
  Star,
  CheckCircle,
  Speed,
  Security,
  Support,
} from '@mui/icons-material'
import { motion } from 'framer-motion'

interface CTASectionProps {
  onStartClick: () => void
}

const CTASection: React.FC<CTASectionProps> = ({ onStartClick }) => {
  const theme = useTheme()

  const benefits = [
    '✓ 14-day free trial',
    '✓ No credit card required',
    '✓ Cancel anytime',
    '✓ 24/7 customer support',
    '✓ Enterprise-grade security',
    '✓ Unlimited team members',
  ]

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
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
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
                🚀 READY TO GET STARTED?
              </Typography>

              <Typography
                variant="h3"
                component="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  lineHeight: 1.2,
                  mb: 3,
                }}
              >
                Transform Your Team Management Today
              </Typography>

              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  mb: 4,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.6,
                }}
              >
                Join thousands of organizations that have already streamlined their operations
                with T.M.S. Start your free trial and experience the difference.
              </Typography>

              {/* Benefits List */}
              <Box sx={{ mb: 4 }}>
                {benefits.map((benefit, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{
                      mb: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 16, color: '#4CAF50' }} />
                    {benefit.replace('✓', '')}
                  </Typography>
                ))}
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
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
                  Start Free Trial
                </Button>

                <Button
                  variant="outlined"
                  size="large"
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
                  Schedule Demo
                </Button>
              </Box>

              {/* Social Proof */}
              <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} sx={{ color: '#FFD700', fontSize: 18 }} />
                  ))}
                </Box>
                <Typography variant="body2">
                  <Box component="span" sx={{ fontWeight: 600 }}>
                    4.9/5
                  </Box>
                  {' '}from 2,000+ reviews
                </Typography>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Content - Stats Cards */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Box sx={{ position: 'relative' }}>
                {/* Main Stats Card */}
                <Paper
                  elevation={8}
                  sx={{
                    p: 4,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: 3,
                  }}
                >
                  <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                    Join the Revolution
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                    See why teams worldwide are making the switch to T.M.S
                  </Typography>

                  {/* Floating Stats */}
                  {[
                    {
                      icon: <Speed />,
                      stat: '40%',
                      label: 'Productivity Increase',
                      position: { top: '-20px', right: '-30px' },
                      color: '#4CAF50',
                    },
                    {
                      icon: <Security />,
                      stat: '99.9%',
                      label: 'Uptime',
                      position: { top: '50%', right: '-40px' },
                      color: '#2196F3',
                    },
                    {
                      icon: <Support />,
                      stat: '24/7',
                      label: 'Support',
                      position: { bottom: '-20px', left: '-30px' },
                      color: '#FF9800',
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                      style={{
                        position: 'absolute',
                        ...item.position,
                      }}
                    >
                      <Paper
                        elevation={4}
                        sx={{
                          p: 2,
                          minWidth: 120,
                          textAlign: 'center',
                          bgcolor: 'rgba(255, 255, 255, 0.95)',
                          color: 'text.primary',
                          borderRadius: 2,
                        }}
                      >
                        <Avatar
                          sx={{
                            bgcolor: item.color,
                            width: 32,
                            height: 32,
                            mx: 'auto',
                            mb: 1,
                            fontSize: 16,
                          }}
                        >
                          {item.icon}
                        </Avatar>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: item.color }}>
                          {item.stat}
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                          {item.label}
                        </Typography>
                      </Paper>
                    </motion.div>
                  ))}

                  {/* Features List */}
                  <Box sx={{ mt: 3 }}>
                    {[
                      'No hidden fees or long-term contracts',
                      'Enterprise-grade security & compliance',
                      'Seamless integration with existing tools',
                    ].map((item, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          mb: 2,
                          p: 1,
                          borderRadius: 1,
                          bgcolor: 'rgba(255, 255, 255, 0.05)',
                        }}
                      >
                        <CheckCircle sx={{ color: '#4CAF50', fontSize: 20 }} />
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default CTASection