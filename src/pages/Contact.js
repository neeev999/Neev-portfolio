import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';
import { keyframes } from '@mui/system';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import SendIcon from '@mui/icons-material/Send';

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

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const contactInfo = [
    {
      icon: <EmailIcon sx={{ fontSize: 24, color: 'primary.main' }} />,
      title: 'Email',
      value: 'neev.melikadan@example.com',
      link: 'mailto:neev.melikadan@example.com',
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 24, color: 'success.main' }} />,
      title: 'Phone',
      value: '+91 98765 43210',
      link: 'tel:+919876543210',
    },
    {
      icon: <LocationOnIcon sx={{ fontSize: 24, color: 'error.main' }} />,
      title: 'Location',
      value: 'Mumbai, India',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <LinkedInIcon />,
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/neev-melikadan',
      color: '#0077b5',
    },
    {
      icon: <GitHubIcon />,
      label: 'GitHub',
      url: 'https://github.com/neev-melikadan',
      color: '#333',
    },
    {
      icon: <TwitterIcon />,
      label: 'Twitter',
      url: 'https://twitter.com/neev_melikadan',
      color: '#1da1f2',
    },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setForm({ name: '', email: '', message: '' });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1000);
  };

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
          Get In Touch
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
          Have a question or want to work together? I'd love to hear from you. 
          Send me a message and I'll respond as soon as possible.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Contact Form */}
        <Grid item xs={12} md={8}>
          <Paper 
            elevation={0}
            sx={{ 
              p: 4, 
              border: '1px solid',
              borderColor: 'grey.200',
              borderRadius: 3,
              animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.2s both` : 'none',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Send Message
            </Typography>
            
            {submitSuccess && (
              <Alert 
                severity="success" 
                sx={{ mb: 3 }}
                onClose={() => setSubmitSuccess(false)}
              >
                Thank you for your message! I'll get back to you soon.
              </Alert>
            )}
            
            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    fullWidth
                    required
                    error={!!errors.name}
                    helperText={errors.name}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-1px)',
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    fullWidth
                    required
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-1px)',
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Your Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    fullWidth
                    required
                    multiline
                    rows={6}
                    error={!!errors.message}
                    helperText={errors.message}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-1px)',
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button 
                    type="submit" 
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    endIcon={<SendIcon />}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                      animation: isSubmitting ? `${pulse} 1s infinite` : 'none',
                    }}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Contact Info & Social Links */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            {/* Contact Information */}
            <Paper 
              elevation={0}
              sx={{ 
                p: 3, 
                border: '1px solid',
                borderColor: 'grey.200',
                borderRadius: 3,
                animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.4s both` : 'none',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Contact Information
              </Typography>
              <Stack spacing={3}>
                {contactInfo.map((info, index) => (
                  <Box key={info.title} sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ mr: 2 }}>{info.icon}</Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {info.title}
                      </Typography>
                      {info.link ? (
                        <Typography 
                          component="a" 
                          href={info.link}
                          variant="body2" 
                          sx={{ 
                            color: 'text.secondary',
                            textDecoration: 'none',
                            '&:hover': {
                              color: 'primary.main',
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {info.value}
                        </Typography>
                      ) : (
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {info.value}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Paper>

            {/* Social Media Links */}
            <Paper 
              elevation={0}
              sx={{ 
                p: 3, 
                border: '1px solid',
                borderColor: 'grey.200',
                borderRadius: 3,
                animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.6s both` : 'none',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Connect With Me
              </Typography>
              <Stack direction="row" spacing={2}>
                {socialLinks.map((social) => (
                  <IconButton
                    key={social.label}
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: social.color,
                      backgroundColor: 'grey.100',
                      border: '1px solid',
                      borderColor: 'grey.200',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: social.color,
                        color: 'white',
                        transform: 'translateY(-2px)',
                        boxShadow: `0 4px 12px ${social.color}40`,
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>
            </Paper>

            {/* Quick Response Note */}
            <Card 
              sx={{ 
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)',
                border: '1px solid',
                borderColor: 'primary.200',
                animation: isVisible ? `${fadeInUp} 0.8s ease-out 0.8s both` : 'none',
              }}
            >
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                  💡 <strong>Quick Response:</strong> I typically respond to messages within 24 hours. 
                  For urgent matters, feel free to reach out via phone or LinkedIn.
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}



