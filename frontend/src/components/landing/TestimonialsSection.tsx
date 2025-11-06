import React, { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
  IconButton,
  useTheme,
  MobileStepper,
} from '@mui/material'
import {
  ChevronLeft,
  ChevronRight,
  FormatQuote,
} from '@mui/icons-material'
import { motion, AnimatePresence } from 'framer-motion'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
}

const TestimonialsSection: React.FC = () => {
  const theme = useTheme()
  const [activeStep, setActiveStep] = useState(0)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechCorp Solutions',
      avatar: 'SJ',
      content: 'T.M.S has revolutionized how we manage our teams. The AI-powered features and real-time collaboration have increased our productivity by 40%. It\'s a game-changer for enterprise team management.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Project Manager',
      company: 'Digital Innovations Ltd',
      avatar: 'MC',
      content: 'The project tracking and task management capabilities are outstanding. We can now monitor progress in real-time and make data-driven decisions. The customer support is also exceptional.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'CTO',
      company: 'NextGen Systems',
      avatar: 'ER',
      content: 'We\'ve tried many project management tools, but T.M.S stands out with its comprehensive features and ease of use. The meeting transcription and conflict resolution features are incredibly valuable.',
      rating: 5,
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Operations Director',
      company: 'Global Logistics Inc',
      avatar: 'DT',
      content: 'The scalability and security features of T.M.S give us confidence for our enterprise operations. It has become the central hub for all our team collaboration needs.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'HR Manager',
      company: 'Creative Agency Pro',
      avatar: 'LW',
      content: 'Managing distributed teams has never been easier. The performance analytics and KPI tracking help us identify areas for improvement and recognize top performers effectively.',
      rating: 5,
    },
  ]

  const maxSteps = testimonials.length

  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps)
  }

  const handleBack = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep - 1 + maxSteps) % maxSteps)
  }

  const handleStepChange = (step: number) => {
    setActiveStep(step)
  }

  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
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
            What Our Customers Say
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}
          >
            Join thousands of organizations that trust T.M.S for their team management needs
          </Typography>
        </motion.div>

        {/* Testimonials Carousel */}
        <Box sx={{ position: 'relative', mb: 4 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card
                sx={{
                  maxWidth: 800,
                  mx: 'auto',
                  p: { xs: 3, md: 6 },
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  position: 'relative',
                }}
              >
                {/* Quote Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    opacity: 0.1,
                  }}
                >
                  <FormatQuote sx={{ fontSize: 80, color: 'text.primary' }} />
                </Box>

                <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                  {/* Testimonial Content */}
                  <Typography
                    variant="h6"
                    component="blockquote"
                    sx={{
                      mb: 4,
                      fontStyle: 'italic',
                      lineHeight: 1.8,
                      fontSize: { xs: '1rem', md: '1.25rem' },
                    }}
                  >
                    "{testimonials[activeStep].content}"
                  </Typography>

                  {/* Rating */}
                  <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
                    <Rating
                      value={testimonials[activeStep].rating}
                      readOnly
                      size="large"
                      sx={{ color: '#FFD700' }}
                    />
                  </Box>

                  {/* Author Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        width: 56,
                        height: 56,
                        fontSize: 20,
                        fontWeight: 600,
                      }}
                    >
                      {testimonials[activeStep].avatar}
                    </Avatar>
                    <Box sx={{ textAlign: 'left' }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {testimonials[activeStep].name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {testimonials[activeStep].role} at {testimonials[activeStep].company}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <IconButton
            onClick={handleBack}
            disabled={activeStep === 0}
            sx={{
              position: 'absolute',
              left: { xs: 10, md: -60 },
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'background.paper',
              boxShadow: 2,
              '&:hover': {
                bgcolor: 'background.paper',
                boxShadow: 4,
              },
            }}
          >
            <ChevronLeft />
          </IconButton>

          <IconButton
            onClick={handleNext}
            disabled={activeStep === maxSteps - 1}
            sx={{
              position: 'absolute',
              right: { xs: 10, md: -60 },
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'background.paper',
              boxShadow: 2,
              '&:hover': {
                bgcolor: 'background.paper',
                boxShadow: 4,
              },
            }}
          >
            <ChevronRight />
          </IconButton>
        </Box>

        {/* Mobile Stepper */}
        <MobileStepper
          steps={maxSteps}
          position="static"
          activeStep={activeStep}
          sx={{
            maxWidth: 400,
            mx: 'auto',
            bgcolor: 'transparent',
            '& .MuiMobileStepper-dot': {
              bgcolor: 'grey.300',
            },
            '& .MuiMobileStepper-dotActive': {
              bgcolor: 'primary.main',
            },
          }}
          nextButton={null}
          backButton={null}
        />

        {/* Trust Badges */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Trusted by Leading Organizations
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 4,
              flexWrap: 'wrap',
              mt: 3,
              opacity: 0.7,
            }}
          >
            {['TechCorp', 'InnovateTech', 'Global Systems', 'Digital Pro', 'NextGen Co'].map((company, index) => (
              <Typography
                key={index}
                variant="body1"
                sx={{
                  fontWeight: 500,
                  color: 'text.secondary',
                  px: 2,
                  py: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              >
                {company}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default TestimonialsSection