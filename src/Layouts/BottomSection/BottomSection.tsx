import {
  ButtonStyle,
  HeadingStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./BottomSection.style";

const BottomSection = () => {
  return (
    <SectionStyle>
      <SectionWrapperStyle>
        <HeadingStyle>Simplify how your team works today.</HeadingStyle>
        <ButtonStyle variant="secondary"> Get Started</ButtonStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default BottomSection;
