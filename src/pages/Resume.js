import React from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';

export default function Resume() {
  const education = [
    {
      degree: "Bachelor in Computer Application",
      school: "Pillai college of arts and science",
      year: "2024 - present",
      gpa: "7.26/10",
    },
    {
      degree: "HSC",
      school: "Seth Hirachand Mutha College of Arts, Commerce and Science",
      year: "2022 - 2024",
      gpa: "36.66%",
    }
  ];

  // const experience = [
  //   {
  //     title: "Software Developer Intern",
  //     company: "Tech Company",
  //     duration: "Summer 2023",
  //     description: "Developed web applications using React and Node.js. Collaborated with senior developers on feature implementation and bug fixes.",
  //     technologies: ["React", "Node.js", "MongoDB", "Git"]
  //   },
  //   {
  //     title: "Frontend Developer",
  //     company: "Startup Company",
  //     duration: "2022 - 2023",
  //     description: "Built responsive user interfaces and improved user experience. Implemented modern design patterns and optimized application performance.",
  //     technologies: ["JavaScript", "HTML", "CSS", "React", "Material-UI"]
  //   },
  //   {
  //     title: "Freelance Web Developer",
  //     company: "Self-Employed",
  //     duration: "2021 - Present",
  //     description: "Created custom websites for small businesses. Managed full-stack development projects from conception to deployment.",
  //     technologies: ["React", "Express.js", "PostgreSQL", "AWS", "Docker"]
  //   }
  // ];

  const skills = [
    { category: "Programming Languages", items: ["JavaScript", "Python", "Java", "C++"] },
    { category: "Frontend", items: ["React", "HTML5", "CSS3", "Material-UI"] },
    { category: "Databases", items: [ "MySQL"] },
    { category: "Tools & Technologies", items: ["Git", "Docker", "AWS", "Firebase", "Figma", "VS Code"] }
  ];

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <Typography variant="h3" gutterBottom sx={{ 
        fontWeight: 700, 
        background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        mb: 4
      }}>
        Resume
      </Typography>

      {/* Education Section */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <SchoolIcon sx={{ mr: 2, color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Education
            </Typography>
          </Box>
          
          {education.map((edu, index) => (
            <Box key={index} sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                {edu.degree}
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                {edu.school}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  {edu.year}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  GPA: {edu.gpa}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {edu.description}
              </Typography>
              {index < education.length - 1 && <Divider sx={{ mt: 2 }} />}
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Experience Section */}
      {/* <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <WorkIcon sx={{ mr: 2, color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Experience
            </Typography>
          </Box>
          
          {experience.map((exp, index) => (
            <Box key={index} sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                {exp.title}
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                {exp.company}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {exp.duration}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {exp.description}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {exp.technologies.map((tech, techIndex) => (
                  <Chip 
                    key={techIndex} 
                    label={tech} 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        backgroundColor: 'primary.50'
                      }
                    }}
                  />
                ))}
              </Box>
              {index < experience.length - 1 && <Divider sx={{ mt: 2 }} />}
            </Box>
          ))}
        </CardContent>
      </Card> */}

      {/* Skills Section */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <CodeIcon sx={{ mr: 2, color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Skills
            </Typography>
          </Box>
          
          <Grid container spacing={3}>
            {skills.map((skill, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
                    {skill.category}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {skill.items.map((item, itemIndex) => (
                      <Chip 
                        key={itemIndex} 
                        label={item} 
                        size="small"
                        sx={{ 
                          backgroundColor: 'primary.50',
                          color: 'primary.main',
                          fontWeight: 500,
                          '&:hover': {
                            backgroundColor: 'primary.100'
                          }
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
