import BestsellerProducts from "../components/BestsellerProducts"
import ProductList from "../components/ProductList"
import ProductsOffer from "../components/ProductsOffer"
import Searvices from "../components/Searvices"
import CarouselStart from "./home/CarouselStart"
import OurProducts from "./home/OurProducts"
import ProductBanner from "./home/ProductBanner"



const Home = () => {
  return (
    <>
    <CarouselStart/>
    <Searvices/>
    <ProductsOffer/>
    <OurProducts/>
    <ProductBanner/>
    <ProductList/>
    <BestsellerProducts/>
    </>
  )
}

export default Home