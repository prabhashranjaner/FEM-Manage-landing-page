import styled from "styled-components";
import media from "../../styles/media";

export const ListElStyle = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  ${media.tablet} {
    flex-direction: row;
    gap: 1.6rem;
  }

  ${media.laptop} {
    gap: 3rem;
  }
`;

export const ItemElStyle = styled.li`
  padding: 0 2.4rem;

  ${media.tablet} {
    position: relative;
    padding: 0;
  }
`;

export const LabelStyle = styled.a`
  transition: all 0.5s;
  font-weight: 700;
  font-size: 1.6rem;
  cursor: pointer;
  color: var(--col-dark);
  font-family: inherit;

  ${media.tablet} {
    &:hover {
      color: var(--col-gray);
    }
  }
`;
