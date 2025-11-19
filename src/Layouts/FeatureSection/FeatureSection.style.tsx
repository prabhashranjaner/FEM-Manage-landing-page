import styled from "styled-components";
import { Flex, Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const SectionWrapperStyle = styled(Wrapper)`
  padding-block: 8rem;
  padding-right: 0;
  width: 100vw;
  gap: 6rem;

  ${media.laptop} {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    padding-right: 1.6rem;
    width: 95vw;
    padding-block: 16rem;
  }
`;

export const HeaderStyle = styled(Flex)`
  text-align: center;
  gap: 1.6rem;
  max-width: 44rem;
  padding-inline: 2.4rem;
  margin-right: 1.6rem;

  ${media.laptop} {
    align-items: flex-start;
    text-align: start;
    max-width: 54rem;
    margin-right: 0;
  }
`;

export const ContentStyle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5.4rem;
`;
