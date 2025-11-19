import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const HeaderEl = styled.header`
  position: relative;
  z-index: 500;
  transition: 0.7s;

  &.active {
    background-color: var(--col-footer-bg);
  }
`;

export const HeaderWrapper = styled(Wrapper)`
  position: relative;
  flex-direction: row;
  justify-content: space-between;
  height: var(--height-header);
`;

export const LogoWrapper = styled.div`
  position: relative;
  width: 15.6rem;
  height: 2.4rem;

  ${media.laptop} {
    width: 18rem;
    height: 2.8rem;
  }
`;

export const RightSide = styled.div`
  ${media.tablet} {
    display: none;
  }

  ${media.laptop} {
    display: block;
  }
`;

export const DesktopNavigation = styled.nav`
  display: none;
  ${media.tablet} {
    display: block;
  }
`;

export const HamburgerWrapper = styled.div`
  cursor: pointer;
  ${media.tablet} {
    display: none;
  }
`;

export const ButtonWrapper = styled.div`
  display: none;

  ${media.laptop} {
    display: block;
  }
`;
