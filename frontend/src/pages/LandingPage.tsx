import React from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  Paper,
  Fade,
  Slide,
} from '@mui/material'
import {
  ArrowForward,
  CheckCircle,
  Timeline,
  Groups,
  Assessment,
  Security,
  Speed,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { LandingLayout } from '../components/layout/LandingLayout'
import FeatureCards from '../components/landing/FeatureCards'
import HeroSection from '../components/landing/HeroSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'
import CTASection from '../components/landing/CTASection'

const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  const handleStartApplication = () => {
    navigate('/login')
    toast.success('Welcome to T.M.S! Please log in to continue.')
  }

  return (
    <LandingLayout>
      {/* Hero Section */}
      <HeroSection onStartClick={handleStartApplication} />

      {/* Feature Cards Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <FeatureCards />
        </Container>
      </Box>

      {/* Key Benefits Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h3"
              component="h2"
              align="center"
              gutterBottom
              sx={{ fontWeight: 700, mb: 2 }}
            >
              Why Choose T.M.S?
            </Typography>
            <Typography
              variant="h6"
              align="center"
              color="text.secondary"
              sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}
            >
              Experience the power of streamlined team management with our comprehensive platform
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {[
              {
                icon: <Speed />,
                title: 'Real-time Collaboration',
                description: 'Work together seamlessly with instant updates, live chat, and real-time document sharing.',
                color: 'primary.main',
              },
              {
                icon: <Security />,
                title: 'Enterprise Security',
                description: 'Bank-level security with role-based access control and data encryption.',
                color: 'success.main',
              },
              {
                icon: <Assessment />,
                title: 'Advanced Analytics',
                description: 'Gain insights with comprehensive KPI tracking, performance metrics, and trend analysis.',
                color: 'warning.main',
              },
              {
                icon: <Timeline />,
                title: 'AI-Powered Features',
                description: 'Leverage artificial intelligence for meeting transcription, conflict resolution, and smart scheduling.',
                color: 'info.main',
              },
              {
                icon: <Groups />,
                title: 'Team Management',
                description: 'Organize teams efficiently with clear hierarchies, role assignments, and communication tools.',
                color: 'secondary.main',
              },
              {
                icon: <CheckCircle />,
                title: 'Task Automation',
                description: 'Automate routine tasks, track progress automatically, and focus on what matters most.',
                color: 'error.main',
              },
            ].map((benefit, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      textAlign: 'center',
                      p: 3,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: 6,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: benefit.color,
                          width: 64,
                          height: 64,
                          fontSize: 32,
                        }}
                      >
                        {benefit.icon}
                      </Avatar>
                    </Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {benefit.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {benefit.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Statistics Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'primary.main' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center">
            {[
              { number: '99.9%', label: 'Uptime Guarantee' },
              { number: '10M+', label: 'Tasks Managed' },
              { number: '50K+', label: 'Active Users' },
              { number: '1000+', label: 'Organizations' },
            ].map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Box textAlign="center" color="white">
                    <Typography variant="h3" component="div" gutterBottom sx={{ fontWeight: 700 }}>
                      {stat.number}
                    </Typography>
                    <Typography variant="h6" component="div">
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <CTASection onStartClick={handleStartApplication} />
    </LandingLayout>
  )
}

export default LandingPage