import { useMemo, useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { keyframes } from '@mui/system';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'FS Practical App',
    description: 'Your Frontend practical app. Opens existing live app.',
    type: 'Course',
    domain: 'FS',
    technologies: ['React'],
    link: 'https://github.com/neeev999/PickNGO',
  },
  {
    title: 'Connect Four',
    description: 'A Python implementation of Connect Four with simple AI.',
    type: 'Personal',
    domain: 'DSA',
    technologies: ['Python'],
    link: '#',
  },
  {
    title: 'To-do List',
    description: 'A Java-based to-do list CLI/GUI application.',
    type: 'Personal',
    domain: 'General',
    technologies: ['Java'],
    link: '#',
  },
  {
    title: 'Priority To-do (DSA)',
    description: 'Priority-based to-do list in Python using data structures.',
    type: 'Personal',
    domain: 'DSA',
    technologies: ['Python'],
    link: '#',
  },
  {
    title: 'Library Management',
    description: 'Database management system project for library operations.',
    type: 'Course',
    domain: 'DBMS',
    technologies: ['MySQL', 'SQL'],
    link: '#',
  },
];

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

export default function Portfolio() {
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  const allTypes = useMemo(() => Array.from(new Set(projects.map((p) => p.type))), []);
  const allDomains = useMemo(() => Array.from(new Set(projects.map((p) => p.domain))), []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const typeOk = selectedTypes.length === 0 || selectedTypes.includes(p.type);
      const domainOk = selectedDomains.length === 0 || selectedDomains.includes(p.domain);
      return typeOk && domainOk;
    });
  }, [selectedTypes, selectedDomains]);

  const toggle = (value, list, setter) => {
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  const clearAllFilters = () => {
    setSelectedTypes([]);
    setSelectedDomains([]);
  };

  const hasActiveFilters = selectedTypes.length > 0 || selectedDomains.length > 0;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Box>
      {/* Header Section */}
      <Box 
        sx={{ 
          textAlign: 'center', 
          mb: 6,
          animation: isVisible ? `${fadeInUp} 0.8s ease-out` : 'none',
        }}
      >
        <Typography 
          variant="h2" 
          component="h1"
          sx={{
            fontSize: { xs: '2rem', md: '2.5rem' },
            fontWeight: 700,
            mb: 2,
            background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          My Portfolio
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontSize: '1.125rem',
            maxWidth: '600px',
            mx: 'auto',
          }}
        >
          A collection of projects I've worked on, showcasing my skills in web development, 
          data structures, and database management.
        </Typography>
      </Box>

      {/* Filter Section */}
      <Paper 
        elevation={0}
        sx={{ 
          p: 3, 
          mb: 4, 
          border: '1px solid',
          borderColor: 'grey.200',
          borderRadius: 3,
          animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.2s both` : 'none',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <FilterListIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
            Filter Projects
          </Typography>
          {hasActiveFilters && (
            <Button
              onClick={clearAllFilters}
              startIcon={<ClearIcon />}
              size="small"
              sx={{ textTransform: 'none' }}
            >
              Clear All
            </Button>
          )}
        </Box>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              Active Filters:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {selectedTypes.map((type) => (
                <Chip
                  key={`type-${type}`}
                  label={`Type: ${type}`}
                  onDelete={() => toggle(type, selectedTypes, setSelectedTypes)}
                  color="primary"
                  variant="outlined"
                  size="small"
                />
              ))}
              {selectedDomains.map((domain) => (
                <Chip
                  key={`domain-${domain}`}
                  label={`Domain: ${domain}`}
                  onDelete={() => toggle(domain, selectedDomains, setSelectedDomains)}
                  color="secondary"
                  variant="outlined"
                  size="small"
                />
              ))}
            </Stack>
          </Box>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Project Type
            </Typography>
            <FormGroup row>
              {allTypes.map((type) => (
                <FormControlLabel
                  key={type}
                  control={
                    <Checkbox 
                      checked={selectedTypes.includes(type)} 
                      onChange={() => toggle(type, selectedTypes, setSelectedTypes)}
                      sx={{
                        '&.Mui-checked': {
                          color: 'primary.main',
                        },
                      }}
                    />
                  }
                  label={type}
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      fontWeight: selectedTypes.includes(type) ? 600 : 400,
                      color: selectedTypes.includes(type) ? 'primary.main' : 'text.primary',
                    },
                  }}
                />
              ))}
            </FormGroup>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Domain
            </Typography>
            <FormGroup row>
              {allDomains.map((domain) => (
                <FormControlLabel
                  key={domain}
                  control={
                    <Checkbox 
                      checked={selectedDomains.includes(domain)} 
                      onChange={() => toggle(domain, selectedDomains, setSelectedDomains)}
                      sx={{
                        '&.Mui-checked': {
                          color: 'secondary.main',
                        },
                      }}
                    />
                  }
                  label={domain}
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      fontWeight: selectedDomains.includes(domain) ? 600 : 400,
                      color: selectedDomains.includes(domain) ? 'secondary.main' : 'text.primary',
                    },
                  }}
                />
              ))}
            </FormGroup>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Summary */}
      <Box 
        sx={{ 
          mb: 3,
          animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.4s both` : 'none',
        }}
      >
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Showing {filtered.length} of {projects.length} projects
        </Typography>
      </Box>

      {/* Projects Grid */}
      <Grid container spacing={4}>
        {filtered.map((project, index) => (
          <Grid key={project.title} item xs={12} sm={6} lg={4}>
            <Box
              sx={{
                animation: isVisible ? `${fadeInUp} 0.8s ease-out ${0.6 + index * 0.1}s both` : 'none',
              }}
            >
              <ProjectCard project={project} />
            </Box>
          </Grid>
        ))}
      </Grid>

      {filtered.length === 0 && (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 8,
            animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.6s both` : 'none',
          }}
        >
          <Typography variant="h6" sx={{ color: 'text.secondary', mb: 2 }}>
            No projects found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            Try adjusting your filters to see more projects.
          </Typography>
          <Button onClick={clearAllFilters} variant="outlined">
            Clear Filters
          </Button>
        </Box>
      )}
    </Box>
  );
}



