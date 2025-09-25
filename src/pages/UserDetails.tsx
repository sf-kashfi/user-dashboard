import { useParams } from "react-router-dom";
import {
  Typography,
  Paper,
  CircularProgress,
  Divider,
} from "@mui/material";
import { useUser } from "../services/apiHooks";

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, isError } = useUser(id!);

  if (isLoading) return <CircularProgress />;
  if (isError) return <div>Error loading user</div>;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {user?.name} ({user?.username})
      </Typography>
      <Typography>Email: {user?.email}</Typography>
      <Typography>Phone: {user?.phone}</Typography>
      <Typography>Website: {user?.website}</Typography>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6">Address</Typography>
      <Typography>
        {user?.address.street}, {user?.address.suite}
      </Typography>
      <Typography>
        {user?.address.city}, {user?.address.zipcode}
      </Typography>
      <Typography>
        Geo: {user?.address.geo.lat}, {user?.address.geo.lng}
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6">Company</Typography>
      <Typography>{user?.company.name}</Typography>
      <Typography>{user?.company.catchPhrase}</Typography>
      <Typography>{user?.company.bs}</Typography>
    </Paper>
  );
}
