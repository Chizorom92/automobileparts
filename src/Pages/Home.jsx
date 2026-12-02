import AboutPreview from "../Components/AboutPreview/AboutPreview";
import ContactCTA from "../Components/ContactCTA/ContactCTA";
import FeaturedProducts from "../Components/FeaturedProducts/FeaturedProduct";
import Hero from "../Components/Hero/Hero";
// import ScrollToTop from "../Components/Scroll/ScrollToTop";
import WhyChooseUs from "../Components/WhyChooseUs/WhyChooseUs";


function Home({ setPage }) {
  return (
    <>
    
      <Hero setPage={setPage} />
      <AboutPreview setPage={setPage} />
      <WhyChooseUs setpage={setPage}/>
      <FeaturedProducts setPage={setPage} />
      <ContactCTA/>
      {/* <ScrollToTop/> */}
      
    </>
  );
}

export default Home;
