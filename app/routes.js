import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("bridal-collection", "routes/bridal-collection.jsx"),
  route("sarees", "routes/sarees.jsx"),
  route("jewellery", "routes/jewellery.jsx"),
  route("products/:slug", "routes/product-detail.jsx"),
];
