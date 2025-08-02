import { gql } from "@apollo/client";

export const GET_ALL_BRANDS = gql`
  query {
    findAllBrands {
      id
      name
      image
    }
  }
`;

export const GET_BRAND_BY_ID = gql`
  query ($id: ID!) {
    findUniqueBrand(id: $id) {
      id
      name
      guitars {
        id
        name
        price
        image
        type
      }
    }
  }
`;

export const GET_GUITAR_BY_ID = gql`
  query ($id: ID!) {
    findUniqueGuitar(id: $id) {
      id
      name
      price
      description
      specifications
      image
      whoPlaysIt {
        name
        image
      }
    }
  }
`;
