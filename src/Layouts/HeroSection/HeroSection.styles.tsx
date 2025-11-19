import styled from "styled-components";
import { ButtonSharedStyle, Flex, Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const SectionWrapperStyle = styled(Wrapper)`
  gap: 3.6rem;

  ${media.tablet} {
    flex-direction: row;
    margin-top: 4rem;
  }

  ${media.laptop} {
    margin-top: 8rem;
    justify-content: space-between;
  }
`;

export const ImageWrapperStyle = styled.div`
  position: relative;
  width: 100%;
  height: 40rem;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    object-fit: contain;
    width: 100%;
    height: 100%;
  }

  ${media.tablet} {
    order: 2;
    img {
      object-position: right;
    }
  }

  ${media.laptop} {
    width: 50%;
  }
`;

export const ContentStyle = styled(Flex)`
  text-align: center;
  gap: 1.2rem;
  padding-inline: 2.4rem;
  max-width: 44rem;

  ${media.tablet} {
    text-align: start;
    align-items: flex-start;
    padding-inline: 0;
  }

  ${media.laptop} {
    max-width: 50rem;
    gap: 1.6rem;
  }
`;

export const HeadingStyle = styled.h1`
  font-size: 3.2rem;
  line-height: 1.4;

  ${media.tablet} {
    font-size: 4rem;
  }

  ${media.laptop} {
    font-size: 5.2rem;
    line-height: 1.2;
  }
`;

export const ButtonStyle = styled(ButtonSharedStyle)`
  padding-top: 1rem;
  padding-inline: 3.6rem;
  margin-top: 3.2rem;
`;
