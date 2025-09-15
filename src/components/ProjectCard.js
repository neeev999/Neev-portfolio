import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import LaunchIcon from '@mui/icons-material/Launch';
import CodeIcon from '@mui/icons-material/Code';
import { keyframes } from '@mui/system';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const getTypeColor = (type) => {
  switch (type.toLowerCase()) {
    case 'personal':
      return { bg: 'rgba(124, 58, 237, 0.1)', color: '#7c3aed' };
    case 'course':
      return { bg: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' };
    default:
      return { bg: 'rgba(107, 114, 128, 0.1)', color: '#6b7280' };
  }
};

const getDomainColor = (domain) => {
  const colors = {
    'FS': { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981' },
    'DSA': { bg: 'rgba(245, 101, 101, 0.1)', color: '#f56565' },
    'DBMS': { bg: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24' },
    'General': { bg: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' },
  };
  return colors[domain] || { bg: 'rgba(107, 114, 128, 0.1)', color: '#6b7280' };
};

export default function ProjectCard({ project }) {
  const { title, description, type, domain, technologies, link } = project;
  const typeColor = getTypeColor(type);
  const domainColor = getDomainColor(domain);

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'grey.200',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
          borderColor: 'primary.main',
          '& .project-card-overlay': {
            opacity: 1,
          },
          '& .project-card-icon': {
            transform: 'scale(1.1)',
          },
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '-200px',
          width: '200px',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
          animation: `${shimmer} 2s infinite`,
          opacity: 0,
          transition: 'opacity 0.3s ease',
        },
        '&:hover::before': {
          opacity: 1,
        },
      }}
    >
      <Box
        className="project-card-overlay"
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 60,
          height: 60,
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1))',
          borderBottomLeft: '60px solid transparent',
          opacity: 0,
          transition: 'opacity 0.3s ease',
        }}
      />
      
      <CardContent sx={{ flexGrow: 1, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600,
              fontSize: '1.125rem',
              lineHeight: 1.3,
              flex: 1,
            }}
          >
            {title}
          </Typography>
          <CodeIcon 
            className="project-card-icon"
            sx={{ 
              color: 'primary.main', 
              ml: 1,
              transition: 'transform 0.3s ease',
            }} 
          />
        </Box>
        
        <Typography 
          variant="body2" 
          sx={{ 
            color: 'text.secondary',
            mb: 3,
            lineHeight: 1.6,
            fontSize: '0.875rem',
          }}
        >
          {description}
        </Typography>
        
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          <Chip 
            label={type} 
            size="small" 
            sx={{
              backgroundColor: typeColor.bg,
              color: typeColor.color,
              fontWeight: 500,
              border: 'none',
            }}
          />
          <Chip 
            label={domain} 
            size="small" 
            sx={{
              backgroundColor: domainColor.bg,
              color: domainColor.color,
              fontWeight: 500,
              border: 'none',
            }}
          />
        </Stack>
        
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {technologies.map((tech) => (
            <Chip 
              key={tech} 
              label={tech} 
              size="small" 
              variant="outlined"
              sx={{
                fontSize: '0.75rem',
                height: 24,
                borderColor: 'grey.300',
                color: 'text.secondary',
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'primary.50',
                  color: 'primary.main',
                },
              }}
            />
          ))}
        </Stack>
      </CardContent>
      
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button 
          href={link} 
          target="_blank" 
          rel="noreferrer"
          variant="contained"
          size="small"
          endIcon={<LaunchIcon sx={{ fontSize: 16 }} />}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            fontSize: '0.875rem',
          }}
        >
          View Project
        </Button>
      </CardActions>
    </Card>
  );
}



