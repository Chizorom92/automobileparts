
import AboutPreview from "../Components/AboutPreview/AboutPreview";
import ContactCTA from "../Components/ContactCTA/ContactCTA";
import FeaturedProducts from "../Components/FeaturedProducts/FeaturedProduct";
import Hero from "../Components/Hero/Hero";
// import ScrollToTop from "../Components/Scroll/ScrollToTop";
import WhyChooseUs from "../Components/WhyChooseUs/WhyChooseUs";
import Visual from "../Components/Video/Visual";
import "./Home.css";



function Home({ setPage }) {
  return (
    <div className="home-page">
      <Hero setPage={setPage} />
      <AboutPreview setPage={setPage} />
      <Visual />
      <WhyChooseUs setpage={setPage} />
      <FeaturedProducts setPage={setPage} />
      <ContactCTA />
      {/* <ScrollToTop/> */}
    </div>
  );
}

export default Home;
