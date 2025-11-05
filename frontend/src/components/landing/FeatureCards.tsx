import React from 'react'
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  useTheme,
} from '@mui/material'
import {
  TaskAlt,
  Groups,
  Timeline,
  Analytics,
  Mic,
  CalendarToday,
  CloudUpload,
  Security,
  Speed,
  Assessment,
  Psychology,
  Gavel,
} from '@mui/icons-material'
import { motion } from 'framer-motion'

interface FeatureCard {
  icon: React.ReactNode
  title: string
  description: string
  color: string
}

const FeatureCards: React.FC = () => {
  const theme = useTheme()

  const features: FeatureCard[] = [
    {
      icon: <TaskAlt />,
      title: 'Task Management',
      description: 'Create, assign, and track tasks with priority levels, tags, and deadline management. Get real-time updates on task progress.',
      color: theme.palette.primary.main,
    },
    {
      icon: <Groups />,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with real-time chat, file sharing, and team-based project management.',
      color: theme.palette.secondary.main,
    },
    {
      icon: <Timeline />,
      title: 'Project Tracking',
      description: 'Monitor project progress with Gantt charts, milestone tracking, and comprehensive project analytics.',
      color: theme.palette.success.main,
    },
    {
      icon: <Analytics />,
      title: 'Performance Analytics',
      description: 'Gain insights with detailed KPI dashboards, performance metrics, and trend analysis for data-driven decisions.',
      color: theme.palette.info.main,
    },
    {
      icon: <Mic />,
      title: 'AI Meeting Assistant',
      description: 'Automatic meeting transcription, summary generation, and action item extraction with AI-powered insights.',
      color: theme.palette.warning.main,
    },
    {
      icon: <CalendarToday />,
      title: 'Smart Scheduling',
      description: 'AI-driven conflict detection, resolution suggestions, and intelligent meeting scheduling across teams.',
      color: theme.palette.error.main,
    },
    {
      icon: <CloudUpload />,
      title: 'Document Management',
      description: 'Centralized file storage with version control, access permissions, and context-aware organization.',
      color: '#9C27B0',
    },
    {
      icon: <Security />,
      title: 'Enterprise Security',
      description: 'Bank-level security with role-based access control, data encryption, and comprehensive audit trails.',
      color: '#2196F3',
    },
    {
      icon: <Speed />,
      title: 'Real-time Updates',
      description: 'Instant notifications, live data synchronization, and real-time collaboration across all modules.',
      color: '#FF9800',
    },
    {
      icon: <Assessment />,
      title: 'Customizable Reports',
      description: 'Generate detailed reports with custom filters, export options, and automated report scheduling.',
      color: '#4CAF50',
    },
    {
      icon: <Psychology />,
      title: 'AI-Powered Insights',
      description: 'Leverage machine learning for predictive analytics, workload optimization, and intelligent recommendations.',
      color: '#E91E63',
    },
    {
      icon: <Gavel />,
      title: 'Compliance & Governance',
      description: 'Ensure regulatory compliance with built-in controls, audit trails, and comprehensive reporting.',
      color: '#795548',
    },
  ]

  return (
    <Box>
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
          Powerful Features for Modern Teams
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: 700, mx: 'auto' }}
        >
          Everything you need to manage your teams, projects, and tasks in one comprehensive platform.
          Built with cutting-edge technology and designed for enterprise scale.
        </Typography>
      </motion.div>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6,
                    borderColor: feature.color,
                  },
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      bgcolor: feature.color,
                      width: 64,
                      height: 64,
                      mx: 'auto',
                      mb: 2,
                      fontSize: 28,
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.6 }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default FeatureCards