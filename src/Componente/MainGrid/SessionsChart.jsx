import * as React from 'react';
import PropTypes from 'prop-types';
import { useTheme, alpha } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { LineChart } from '@mui/x-charts/LineChart';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import { fadeIn, staggerContainer } from '../../Utils/motion';

const StyledCard = styled(Card)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(10px)",
  borderRadius: "20px",
  border: theme.borders.light,
  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.1)",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  "&:hover": {
    boxShadow: "0 12px 40px 0 rgba(31, 38, 135, 0.2)",
  },
}));

const StyledTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 700,
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.light} 90%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  position: "relative",
  paddingBottom: "8px",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: -4,
    left: 0,
    width: "60px",
    height: "3px",
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
    transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  "&:hover::after": {
    width: "100%",
  },
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  borderRadius: "8px",
  padding: "6px 16px",
  fontSize: "0.875rem",
  fontWeight: 600,
  background: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {},
}));

const ChartContainer = styled(Box)(({ theme }) => ({
  height: 300,
  width: "100%",
  position: "relative",
  overflow: "hidden",
  borderRadius: "12px",
  background: alpha(theme.palette.primary.main, 0.05),
  padding: "16px",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    background: alpha(theme.palette.primary.main, 0.1),
  },
}));

const LegendContainer = styled(Stack)(({ theme }) => ({
  padding: "12px 16px",
  borderRadius: "12px",
  background: alpha(theme.palette.primary.main, 0.05),
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    background: alpha(theme.palette.primary.main, 0.1),
  },
}));

const LegendItem = styled(Stack)(({ theme, color }) => ({
  alignItems: "center",
  gap: theme.spacing(1),
  padding: "4px 12px",
  borderRadius: "8px",
  background: "rgba(255, 255, 255, 0.8)",
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    background: "rgba(255, 255, 255, 1)",
  },
  "& .dot": {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: color,
  },
}));

function AreaGradient({ color, id }) {
  return (
    <defs>
      <linearGradient id={id} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity={0.5} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
  );
}

AreaGradient.propTypes = {
  color: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
};

function getDaysInMonth(month, year) {
  const date = new Date(year, month, 0);
  const monthName = date.toLocaleDateString('en-US', {
    month: 'short',
  });
  const daysInMonth = date.getDate();
  const days = [];
  let i = 1;
  while (days.length < daysInMonth) {
    days.push(`${monthName} ${i}`);
    i += 1;
  }
  return days;
}

export default function SessionsChart() {
  const theme = useTheme();

  const containerVariants = staggerContainer(0.1, 0.2);
  
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      style={{ width: "100%" }}
    >
      <StyledCard>
        <CardContent sx={{ p: 3, width: "100%" }}>
          <Stack spacing={3}>
            <motion.div variants={fadeIn("down", "spring", 0.2, 0.7)}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <StyledTitle>Deals</StyledTitle>
                <StyledChip label="Last 7 days" />
              </Stack>
            </motion.div>

            <motion.div variants={fadeIn("up", "spring", 0.4, 0.7)}>
              <ChartContainer>
                <LineChart
                  series={[
                    {
                      data: [4000, 3000, 2000, 2780, 1890, 2390, 3490],
                      label: 'direct',
                      color: theme.palette.primary.main,
                    },
                    {
                      data: [2400, 1398, 9800, 3908, 4800, 3800, 4300],
                      label: 'referral',
                      color: theme.palette.secondary.main,
                    },
                    {
                      data: [2400, 1398, 9800, 3908, 4800, 3800, 4300],
                      label: 'organic',
                      color: theme.palette.success.main,
                    },
                  ]}
                  height={268}
                  margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                  sx={{
                    "& .MuiLineElement-root": {
                      strokeWidth: 3,
                      strokeLinecap: "round",
                    },
                    "& .MuiAreaElement-root": {
                      fill: `url(#gradient-${theme.palette.primary.main})`,
                    },
                  }}
                >
                  <defs>
                    <linearGradient id={`gradient-${theme.palette.primary.main}`} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ChartContainer>
            </motion.div>

            <motion.div variants={fadeIn("up", "spring", 0.6, 0.7)}>
              <LegendContainer direction="row" spacing={2}>
                <LegendItem direction="row" color={theme.palette.primary.main}>
                  <div className="dot" />
                  <Typography variant="body2" fontWeight={600}>Direct</Typography>
                </LegendItem>
                <LegendItem direction="row" color={theme.palette.secondary.main}>
                  <div className="dot" />
                  <Typography variant="body2" fontWeight={600}>Referral</Typography>
                </LegendItem>
                <LegendItem direction="row" color={theme.palette.success.main}>
                  <div className="dot" />
                  <Typography variant="body2" fontWeight={600}>Organic</Typography>
                </LegendItem>
              </LegendContainer>
            </motion.div>
          </Stack>
        </CardContent>
      </StyledCard>
    </motion.div>
  );
}