import { useState } from "react";
import { ButtonSharedStyle } from "../../styles/shared";
import {
  ButtonWrapper,
  DesktopNavigation,
  HamburgerWrapper,
  HeaderEl,
  HeaderWrapper,
  LogoWrapper,
  RightSide,
} from "./Header.styles";
import MobileNavigation from "../../components/MobileNavigation/MobileNavigation";
import NavList from "../../components/NavList/NavList";

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <HeaderEl>
      <HeaderWrapper>
        <MobileNavigation isMenuActive={isMenuActive} />

        <LogoWrapper>
          <img src="/images/logo.svg" alt="logo" />
        </LogoWrapper>

        <DesktopNavigation>
          <NavList />
        </DesktopNavigation>

        <RightSide>
          <ButtonWrapper>
            <ButtonSharedStyle>Get Started</ButtonSharedStyle>
          </ButtonWrapper>
          <HamburgerWrapper>
            {isMenuActive ? (
              <img
                alt="cancel-button"
                src="images/icon-close.svg"
                onClick={() => setIsMenuActive(false)}
              />
            ) : (
              <img
                alt="hamburger"
                src="/images/icon-hamburger.svg"
                onClick={() => setIsMenuActive(true)}
              />
            )}
          </HamburgerWrapper>
        </RightSide>
      </HeaderWrapper>
    </HeaderEl>
  );
};

export default Header;
