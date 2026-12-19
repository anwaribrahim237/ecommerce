import {
  Container,
  TextField,
  Button,
} from "@mui/material";

function Checkout() {

  return (
    <Container>

      <h1>Checkout</h1>

      <TextField
        fullWidth
        label="Name"
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Address"
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Phone"
        sx={{ mb: 2 }}
      />

      <Button
        variant="contained"
      >
        Place Order
      </Button>

    </Container>
  );
}

export default Checkout;