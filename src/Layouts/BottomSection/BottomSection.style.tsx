import styled from "styled-components";
import media from "../../styles/media";
import { ButtonSharedStyle, Heading2, Wrapper } from "../../styles/shared";

export const SectionStyle = styled.section`
  background-color: var(--col-primary);
  background-image: url(/images/bg-simplify-section-mobile.svg);
  background-repeat: no-repeat;

  ${media.tablet} {
    background-image: url(/images/bg-simplify-section-desktop.svg);
  }
`;

export const SectionWrapperStyle = styled(Wrapper)`
  gap: 3.2rem;
  padding-block: 8rem;
  text-align: center;

  ${media.tablet} {
    flex-direction: row;
    justify-content: space-between;
    text-align: start;
  }
`;

export const HeadingStyle = styled(Heading2)`
  color: var(--col-light);
  font-size: 3.4rem;
  max-width: 30rem;

  ${media.tablet} {
    max-width: 36rem;
    font-size: 3.6rem;
  }

  ${media.laptop} {
    font-size: 3.8rem;
  }
`;

export const ButtonStyle = styled(ButtonSharedStyle)`
  padding-top: 1rem;

  ${media.laptop} {
    padding-inline: 5rem;
    font-size: 1.8rem;
  }
`;
