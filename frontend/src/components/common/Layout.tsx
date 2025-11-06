import React from 'react'
import { Box } from '@mui/material'

interface DashboardLayoutProps {
  children: React.ReactNode
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar will go here */}
      <Box sx={{ width: 240, bgcolor: 'background.paper' }}>
        {/* Navigation content */}
      </Box>

      {/* Main content */}
      <Box sx={{ flexGrow: 1, p: 3 }}>
        {/* Header will go here */}
        <Box sx={{ mb: 3 }}>
          {/* Header content */}
        </Box>

        {/* Page content */}
        {children}
      </Box>
    </Box>
  )
}

export default DashboardLayout