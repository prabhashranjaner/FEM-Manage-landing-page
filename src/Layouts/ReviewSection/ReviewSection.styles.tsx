import styled from "styled-components";
import media from "../../styles/media";
import { ButtonSharedStyle, Centered } from "../../styles/shared";

export const SectionElStyle = styled.section`
  text-align: center;
  padding-block: 2.4rem 4.8rem;
`;

export const ContentStyle = styled.div`
  margin-block: 8rem;
`;

export const MobileSlideStyle = styled.div`
  ${media.tablet} {
    display: none;
  }
`;

export const DesktopSlideStyle = styled.div`
  display: none;
  grid-template-columns: repeat(auto-fit, minmax(40rem, 1fr));
  gap: 6rem 2rem;

  ${media.tablet} {
    display: grid;
  }
`;

export const DotStyle = styled.div`
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border: 1px solid var(--col-primary);
  transition: all 0.3s;

  &.active {
    background-color: var(--col-primary);
  }
`;

export const DotsStyle = styled(Centered)`
  gap: 0.8rem;
  margin-block: 2.4rem 6rem;
`;

export const ButtonStyle = styled(ButtonSharedStyle)`
  padding-top: 1rem;
`;
