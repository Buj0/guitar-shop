import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, gql } from "@apollo/client";
import Butterfly from "../images/Butterfly.png";
import Logo from "../images/VibeStrings.png";
import GradientShape from '../images/GradientShape.png';
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

const GET_GUITAR_DETAILS = gql`
  query GetGuitarDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

const GuitarDetails = () => {
  const { brandId, modelId } = useParams();
  const [activeTab, setActiveTab] = useState("specs");
  const { t } = useTranslation();

  const { loading, error, data } = useQuery(GET_GUITAR_DETAILS, {
    variables: { brandId, modelId },
  });

  if (loading) return <p>Loading guitar details...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const guitar = data?.findUniqueModel;

  return (
    <>
    <div
      style={{
        padding: "20px",
        margin: "auto",
        fontFamily: "Arial, sans-serif",
        position: "relative",
        minHeight: "100vh",
      }}
    >
      <Link
        to={`/brands/${brandId}`}
        style={{
          fontFamily: 'Satoshi',
          color: "#3D3D46",
          display: "inline-block",
          marginBottom: "20px",
          textDecoration: "none",
          fontWeight: "600",
          fontSize: "1rem",
          margin:'20px 0px -20px 30px'
        }}
      >
        &lt; <span style={{ marginRight: 0 }}></span> {t("homePage.backToList")}
      </Link>

      <div>
        <Link
        to={'/'}>
        <div className="flex items-center justify-start m-[20px] ml-20">
          <img className="w-[22px] h-[22px]" src={Butterfly} alt="Butterfly" />
          <img className="w-[90px] h-[22px] mt-1" src={Logo} alt="Logo" />
        </div>
        </Link>
        <div className="w-full flex justify-center sm:justify-start px-4 mt-[100px] mb-[300px]">
          <div className="max-w-[450px] text-center sm:text-left sm:ml-[30px]">
            <p
              className="font-bold text-[46px] leading-tight"
              style={{ fontFamily: "Satoshi" }}
            >
              {guitar.name}
            </p>
          </div>
        </div>

        <img
          style={{ position: "absolute", top: 0, right: 0 }}
          className="hidden lg:block md:max-w-[512px] lg:max-w-[576px] mx-auto"
          src={GradientShape}
          alt=""
        />
              <img
        src={guitar.image}
        alt={guitar.name}
        className="hidden lg:block md:max-w-[342px] lg:max-w-[396px] mx-auto"
           style={{ position: "absolute", top: '70px', right: '40px', mixBlendMode: 'multiply',filter: 'brightness(1.5)',  transform: 'rotate(-45deg)'}}
      />
      </div>




      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("specs")}
          style={{
            width: '50%',
            color: activeTab === "specs" ? "#FF8A5D" : "#9292A3",
            borderBottom: activeTab === "specs" ? "3px solid #FF8A5D" : "none",
            cursor: "pointer",
            padding: "10px",
            fontWeight: "600",
          }}
        >
          Specifications
        </button>
        <button
          onClick={() => setActiveTab("musicians")}
          style={{
            width: '50%',
            color: activeTab === "musicians" ? "#FF8A5D" : "#9292A3",
            borderBottom: activeTab === "musicians" ? "3px solid #FF8A5D" : "none",
            padding: "10px",
            fontWeight: "600",
          }}
        >
          Who Plays It
        </button>
      </div>

      {activeTab === "specs" && (
        <div
          style={{
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            padding: "20px",
            borderRadius: "0 4px 4px 4px",
            margin: "0 auto 40px",
          }}
        >
          <p style={{ marginBottom: "20px", fontSize: "1.1rem", color: "#000" , fontFamily:'Satoshi',width:'80%',}}>
            {guitar.description}
          </p>
          <ul style={{width:'80%', display:'flex',flexDirection:'column', alignItems:'start', paddingLeft: 0, fontSize: "1rem", color: "#000",fontFamily:'Satoshi' }}>
            <li>• Body Wood: {guitar.specs.bodyWood}</li>
            <li>• Neck Wood: {guitar.specs.neckWood}</li>
            <li>• Fingerboard Wood: {guitar.specs.fingerboardWood}</li>
            <li>• Pickups: {guitar.specs.pickups}</li>
            <li>• Tuners: {guitar.specs.tuners}</li>
            <li>• Scale Length: {guitar.specs.scaleLength}</li>
            <li>• Bridge: {guitar.specs.bridge}</li>
          </ul>
        </div>
      )}

      {activeTab === "musicians" && (
        <div style={{display:'flex', gap:20, flexWrap:'wrap', justifyContent:'center'}}
        >
          {guitar.musicians.length === 0 ? (
            <p>No musicians listed for this model.</p>
          ) : (
            guitar.musicians.map((musician, index) => (
              <div
                key={index}
                style={{
                  display:'flex',
                   alignItems:'center', 
                   justifyContent:'center',
                   marginBottom:30,
                }}
              >
                   
                <div style={{backgroundColor:'#FFEFE8',padding:15,}}>
                  <img
                  src={musician.musicianImage}
                  alt={musician.name}
                  style={{
                    width: "300px",
                    height: "300px",
                  }}
                />
                <div>
                  <p className="text-center" style={{color:'#666666',fontFamily:'Satoshi', marginTop:15,fontSize: "1.1rem" }}>{musician.name}</p>
                </div>
              </div>
                </div>
                
            ))
          )}
        </div>
      )}
    </div>
      <Footer/>
      </>
  );
};

export default GuitarDetails;
