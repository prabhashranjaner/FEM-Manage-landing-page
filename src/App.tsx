import {
  BottomSection,
  FeatureSection,
  Footer,
  Header,
  HeroSection,
  ReviewSection,
} from "./Layouts";
import GlobalStyle from "./styles/GlobalStyles";

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <HeroSection />
      <FeatureSection />
      <ReviewSection />
      <BottomSection />
      <Footer />
    </>
  );
}

export default App;
