import React from 'react';
import { gql, useQuery } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import Home1stSct from '../components/Home1stSct';
import WhyVibeString from '../components/WhyVibeString';
import AppInstall from '../components/AppInstall';
import Footer from '../components/Footer';
import { useTranslation } from 'react-i18next';

const GET_BRANDS = gql`
  query GetBrands {
    findAllBrands {
      id
      name
      image
    }
  }
`;

function HomePage() {
  const navigate = useNavigate();
    const { t } = useTranslation();
  
  const { loading, error, data } = useQuery(GET_BRANDS);

  if (loading) return <p>Loading brands...</p>;
  if (error) return <p>Error loading brands: {error.message}</p>;

  return (
    <>
    <Home1stSct/>
        <div className="p-6">
  <p className="font-bold text-[46px] text-center" style={{ fontFamily: 'Satoshi' }}>
    {t("homePage.featuringThe")} 
      <span className="text-[#FF6428] ml-30px"> {t("homePage.bestBrands")}</span>
    </p>      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.findAllBrands.map((brand) => (
          <div
            key={brand.id}
            className="cursor-pointer  rounded p-4 hover:shadow-lg"
            onClick={() => navigate(`/brands/${brand.id}`)}
          >
            {brand.image ? (
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-32 object-contain mb-2 grayscale opacity-50"
              />
            ) : (
              <div className="w-full h-32 bg-gray-200 mb-2 flex items-center justify-center">
                No Image
              </div>
            )}
          </div>
        ))}
      </div>
    
    </div>
    
    <WhyVibeString/>
    <AppInstall/>
    <Footer/>
    </>

  );
}

export default HomePage;
