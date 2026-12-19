import React from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  removeFromCart,
  addToCart,
} from "../feature/cart/cartSlice";

import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Stack,
} from "@mui/material";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state) => state.cart.items
  );

  const total = items.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
      >
        Shopping Cart
      </Typography>

      {items.length === 0 && (
        <Typography variant="h6">
          Cart is Empty
        </Typography>
      )}

      {items.map((item) => (
        <Card
          key={item.id}
          sx={{
            display: "flex",
            mb: 3,
            p: 2,
            alignItems: "center",
          }}
        >
          <CardMedia
            component="img"
            image={item.image}
            alt={item.name}
            sx={{
              width: 150,
              height: 150,
              objectFit: "cover",
              borderRadius: 2,
            }}
          />

          <Box sx={{ flexGrow: 1, ml: 3 }}>
            <CardContent>
              <Typography variant="h5">
                {item.name}
              </Typography>

              <Typography
                color="success.main"
                sx={{ mt: 1 }}
              >
                ₹{item.price}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                Quantity: {item.quantity}
              </Typography>

              <Typography
                variant="body1"
                sx={{ mt: 1 }}
              >
                Sub Total: ₹
                {item.price *
                  item.quantity}
              </Typography>

              <Stack
                direction="row"
                spacing={2}
                sx={{ mt: 2 }}
              >
                <Button
                  variant="contained"
                  onClick={() =>
                    dispatch(
                      addToCart(item)
                    )
                  }
                >
                  +
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() =>
                    dispatch(
                      removeFromCart(
                        item.id
                      )
                    )
                  }
                >
                  Remove
                </Button>
              </Stack>
            </CardContent>
          </Box>
        </Card>
      ))}

      {items.length > 0 && (
        <Typography
          variant="h4"
          sx={{
            mt: 4,
            textAlign: "right",
          }}
        >
          Total: ₹{total}
        </Typography>
      )}
    </Container>
  );
}

export default Cart;