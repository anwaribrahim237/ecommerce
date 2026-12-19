import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../feature/cart/cartSlice";
import products from "../feature/products";

import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

function Home() {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let filteredProducts = products.filter((item) =>
    item.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (category !== "All") {
    filteredProducts = filteredProducts.filter(
      (item) => item.category === category
    );
  }

  if (sort === "low") {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
      >
        Products
      </Typography>

      <Box
        display="flex"
        gap={2}
        mb={4}
      >
        <TextField
          label="Search"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <MenuItem value="All">
            All
          </MenuItem>

          <MenuItem value="Mobile">
            Mobile
          </MenuItem>

          <MenuItem value="Electronics">
            Electronics
          </MenuItem>

          <MenuItem value="Accessories">
            Accessories
          </MenuItem>
        </TextField>

        <TextField
          select
          label="Sort"
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <MenuItem value="">
            Default
          </MenuItem>

          <MenuItem value="low">
            Low To High
          </MenuItem>

          <MenuItem value="high">
            High To Low
          </MenuItem>
        </TextField>
      </Box>

      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            key={product.id}
          >
            <Card>
              <CardMedia
                component="img"
                height="220"
                image={product.image}
              />

              <CardContent>
                <Typography variant="h6">
                  {product.name}
                </Typography>

                <Typography color="primary">
                  {product.category}
                </Typography>

                <Typography
                  color="success.main"
                  sx={{ mb: 2 }}
                >
                  ₹{product.price}
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={() =>
                    dispatch(
                      addToCart(product)
                    )
                  }
                >
                  Add To Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;