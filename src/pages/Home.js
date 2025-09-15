import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { keyframes } from '@mui/system';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { Link as RouterLink } from 'react-router-dom';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const profile = {
  name: 'Neev Melikadan',
  title: 'BCA Student & Web Developer',
  bio: "Hi, I'm Neev 👋 A passionate BCA student from Mumbai who enjoys coding, exploring web technologies, and experimenting with AI tools. I'm dedicated to learning, improving every day, and finding creative ways to use technology to solve real-world problems.",
  avatarUrl: 'https://via.placeholder.com/200',
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'MySQL',
    'Java',
    'Problem-solving',
    'Web Development',
  ],
  highlights: [
    {
      icon: <CodeIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Full-Stack Development',
      description: 'Building modern web applications with React, Node.js, and databases.',
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Continuous Learning',
      description: 'Currently pursuing BCA while exploring cutting-edge technologies.',
    },
    {
      icon: <RocketLaunchIcon sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Innovation Focus',
      description: 'Passionate about AI tools and finding creative tech solutions.',
    },
  ],
};

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)',
          borderRadius: 4,
          py: { xs: 6, md: 8 },
          px: { xs: 3, md: 6 },
          mb: 8,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          },
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={8}>
            <Box
              sx={{
                animation: isVisible ? `${fadeInUp} 0.8s ease-out` : 'none',
              }}
            >
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 700,
                  mb: 2,
                  background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {profile.name}
              </Typography>
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  fontWeight: 600,
                  color: 'text.secondary',
                  mb: 3,
                }}
              >
                {profile.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: '1.125rem',
                  lineHeight: 1.7,
                  color: 'text.secondary',
                  mb: 4,
                  maxWidth: '600px',
                }}
              >
                {profile.bio}
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  component={RouterLink}
                  to="/portfolio"
                  variant="contained"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  View My Work
                </Button>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  Get In Touch
                </Button>
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.2s both` : 'none',
              }}
            >
              <Avatar
                src={profile.avatarUrl}
                alt={profile.name}
                sx={{
                  width: { xs: 180, md: 220 },
                  height: { xs: 180, md: 220 },
                  border: '4px solid',
                  borderColor: 'background.paper',
                  boxShadow: '0 20px 40px rgba(37, 99, 235, 0.2)',
                  animation: `${float} 3s ease-in-out infinite`,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Skills Section */}
      <Box sx={{ mb: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontSize: { xs: '1.75rem', md: '2.25rem' },
            fontWeight: 700,
            textAlign: 'center',
            mb: 2,
          }}
        >
          Skills & Technologies
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: 'text.secondary',
            mb: 4,
            fontSize: '1.125rem',
          }}
        >
          Technologies I work with and enjoy learning
        </Typography>
        <Stack
          direction="row"
          spacing={2}
          flexWrap="wrap"
          useFlexGap
          justifyContent="center"
          sx={{
            animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.4s both` : 'none',
          }}
        >
          {profile.skills.map((skill, index) => (
            <Chip
              key={skill}
              label={skill}
              sx={{
                px: 2,
                py: 1,
                fontSize: '0.875rem',
                fontWeight: 500,
                backgroundColor: 'grey.100',
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'grey.200',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                },
                animation: isVisible ? `${fadeInUp} 0.8s ease-out ${0.5 + index * 0.1}s both` : 'none',
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Highlights Section */}
      <Box>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontSize: { xs: '1.75rem', md: '2.25rem' },
            fontWeight: 700,
            textAlign: 'center',
            mb: 2,
          }}
        >
          What I Do
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: 'text.secondary',
            mb: 6,
            fontSize: '1.125rem',
          }}
        >
          My areas of focus and expertise
        </Typography>
        <Grid container spacing={4}>
          {profile.highlights.map((highlight, index) => (
            <Grid key={highlight.title} item xs={12} md={4}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  border: '1px solid',
                  borderColor: 'grey.200',
                  transition: 'all 0.3s ease',
                  animation: isVisible ? `${fadeInUp} 0.8s ease-out ${0.6 + index * 0.2}s both` : 'none',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ mb: 2 }}>{highlight.icon}</Box>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    {highlight.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.6,
                    }}
                  >
                    {highlight.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
