import * as React from "react";
import Grid from "@mui/material/Grid2";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import SessionsChart from "./SessionsChart";
import StatCard from "./StatCard";
import { useDispatch, useSelector } from "react-redux";
import UsersGrid from "../UsersGrid/UsersGrid";
import { fetchUsers } from "../../redux/Slices/UsersSlice";
import { fetchDeals } from "../../redux/Slices/dealsSlice";
import { fetchTrips } from "../../redux/Slices/tripsSlice";
import { fetchShipments } from "../../redux/Slices/shipmentSlice";

export default function MainGrid() {
  const dispatch = useDispatch();
  const { totalData: totalUsers, UsersLoading } = useSelector((state) => state.users);
  const { totalData: totalTrips, loading: tripsLoading } = useSelector((state) => state.trips);
  const { totalData: totalShipments, loading: shipmentsLoading } = useSelector((state) => state.shipments);
  const { totalData: totalDeals, loading: dealsLoading } = useSelector((state) => state.deals);

  React.useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchDeals());
    dispatch(fetchTrips());
    dispatch(fetchShipments());
  }, []);

  const data = [
    {
      title: "Users",
      value: `${totalUsers}`,
      trend: "up",
      data: [
        200, 24, 220, 260, 240, 380, 100, 240, 280, 240, 300, 340, 320, 360,
        340, 380, 360, 400, 380, 420, 400, 640, 340, 460, 440, 480, 460, 600,
        880, 920,
      ],
      isLoading: UsersLoading,
    },
    {
      title: "Trips",
      value: `${totalTrips}`,
      trend: "down",
      data: [
        1640, 1250, 970, 1130, 1050, 900, 720, 1080, 900, 450, 920, 820, 840,
        600, 820, 780, 800, 760, 380, 740, 660, 620, 840, 500, 520, 480, 400,
        360, 300, 220,
      ],
      isLoading: tripsLoading,
    },
    {
      title: "Shipments",
      value: `${totalShipments}`,
      trend: "neutral",
      data: [
        500, 400, 510, 530, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620,
        510, 530, 520, 410, 530, 520, 610, 530, 520, 610, 530, 420, 510, 430,
        520, 510,
      ],
      isLoading: shipmentsLoading,
    },
    {
      title: "Deals",
      value: `${totalDeals}`,
      trend: "down",
      data: [
        500, 400, 510, 30, 520, 600, 530, 520, 510, 730, 520, 510, 530, 620,
        510, 530, 520, 410, 530, 520, 610, 530, 20, 610, 530, 20, 510, 430, 520,
        510,
      ],
      isLoading: dealsLoading,
    },
  ];

  return (
    <Box>
      {/* cards */}
      <Typography component="h2" variant="h6" sx={{ mb: 2, fontWeight: 'bold', fontSize: '1.4rem' }}>
        Overview
      </Typography>
      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
      >
        {data.map((card, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }} sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
            <StatCard {...card} isloading={card.isLoading} />
          </Grid>
        ))}

        <Grid size={{ xs: 12, md: 12 }}>
          <SessionsChart />
        </Grid>

      </Grid>
      <Typography component="h2" variant="h6" sx={{ mb: 2, fontWeight: 'bold', fontSize: '1.4rem' }}>
        Users
      </Typography>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ xs: 12, lg: 12 }}>
          <UsersGrid inHomePage={true} />
        </Grid>
      </Grid>
    </Box>
  );
}
