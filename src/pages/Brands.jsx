import React, { useState } from "react";
import { gql, useQuery } from "@apollo/client";
import { useParams, useNavigate } from "react-router-dom";
import Brands1stSct from "../components/Brands1stSct";
import vector from "../images/Vector.png";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";
const GET_BRAND_AND_MODELS = gql`
  query GetBrandAndModels($brandId: ID!) {
    findUniqueBrand(id: $brandId) {
      id
      name
      image
      models {
        id
        name
        type
        image
        price
      }
    }
  }
`;

export default function Brands() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data, loading, error } = useQuery(GET_BRAND_AND_MODELS, {
    variables: { brandId: id },
  });

  const [filterType, setFilterType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  if (loading) return <p>Loading brand info...</p>;
  if (error) return <p>Error loading brand info: {error.message}</p>;

  let models = data.findUniqueBrand.models || [];

  const uniqueTypes = [
    "All",
    ...Array.from(new Set(models.map((m) => m.type.trim()))),
  ];

  if (filterType !== "All") {
    models = models.filter(
      (model) =>
        model.type.trim().toLowerCase() === filterType.trim().toLowerCase()
    );
  }

  if (searchTerm.trim() !== "") {
    models = models.filter((model) =>
      model.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const modelsPerPage = 6;
  const totalPages = Math.ceil(models.length / modelsPerPage);
  const displayedModels = models.slice(
    (page - 1) * modelsPerPage,
    page * modelsPerPage
  );

  return (
    <div>
      <div style={{ margin: "30px 0px -10px 30px" }}>
        <button
          style={{ color: "##3D3D46", fontWeight: 500 }}
          onClick={() => navigate("/")}
        >
          &lt; {t("homePage.backToHome")}
        </button>
      </div>

      <Brands1stSct />
      <div style={{ marginTop: "-200px" }}>
        <p
          className="font-bold text-[32px] leading-tight text-center"
          style={{ fontFamily: "Satoshi" }}
        >
          {t("brandPage.checkOutThe")}
          <span className="text-[#FF6428]"> {t("brandPage.selection")}</span>
        </p>

        <div className="flex items-center justify-center gap-3">
          <div
            style={{
              border: "1px solid #D0D0D0",
              width: 150,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img className="w-[20px] h-4" src={vector} alt="" />
            <select
              style={{ color: "gray" }}
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setPage(1);
              }}
            >
              {uniqueTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              border: "1px solid #D0D0D0",
              width: 200,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <input
              type="text"
              placeholder="Search models"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              style={{ marginLeft: "10px" }}
            />
          </div>
        </div>

        <div className="min-h-screen flex flex-col items-center justify-center p-4">
          {displayedModels.length === 0 ? (
            <p className="text-center">No models found.</p>
          ) : (
            <div className="w-full max-w-6xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
                {displayedModels.map((model) => (
                  <div
                    key={model.id}
                    onClick={() =>
                      navigate(
                        `/guitars/${data.findUniqueBrand.id}/${model.id}`
                      )
                    }
                    className="w-full max-w-xs cursor-pointer p-4 transition-all hover:scale-105 bg-white "
                  >
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-[350px] h-48 object-contain"
                    />
                    <p className="font-satoshi font-bold text-lg mt-3">
                      {model.name}
                    </p>
                    <p className="text-gray-600">
                      {t("brandPage.price")}: ${model.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "end",
            marginRight: 30,
            gap: 20,
          }}
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                style={{
                  paddingTop: 5,
                  paddingBottom: 5,
                  paddingLeft: 10,
                  paddingRight: 10,
                  borderRadius: 5,
                  border: `1px solid ${pageNum === page ? "orange" : "gray"}`,
                  color: pageNum === page ? "orange" : "gray",
                }}
              >
                {pageNum}
              </button>
            )
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
