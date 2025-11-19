import {
  ButtonStyle,
  ContentStyle,
  HeadingStyle,
  ImageWrapperStyle,
  SectionWrapperStyle,
} from "./HeroSection.styles";

const HeroSection = () => {
  return (
    <section>
      <SectionWrapperStyle>
        <ImageWrapperStyle>
          <img alt="hero" src="/images/illustration-intro.svg" />
        </ImageWrapperStyle>

        <ContentStyle>
          <HeadingStyle>
            Bring everyone together to build better products.
          </HeadingStyle>

          <p>
            Manage makes it simple for software teams to plan day-to-day tasks
            while keeping the larger team goals in view.
          </p>

          <ButtonStyle>Get Started</ButtonStyle>
        </ContentStyle>
      </SectionWrapperStyle>
    </section>
  );
};

export default HeroSection;
