import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.div`
  position: relative;
  background-color: hsla(227, 12%, 61%, 0.05);
  border-radius: 5px;
  text-align: center;
  padding: 5.6rem 2.4rem 3rem;
  width: 90%;
  max-width: 48rem;
  margin-inline: auto;
  border-radius: 5px;

  ${media.tablet} {
    min-height: 24rem;
  }
`;

export const ContentStyle = styled.div`
  width: 100%;
`;

export const ImageWrapperStyle = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 7rem;
  height: 7rem;
  border-radius: 50%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const NameStyle = styled.h5`
  font-size: 1.7rem;
  margin-bottom: 1.6rem;
`;

export const DetailStyle = styled.p`
  font-size: 1.5rem;
`;
