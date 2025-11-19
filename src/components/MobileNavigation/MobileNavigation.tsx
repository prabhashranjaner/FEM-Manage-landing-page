import NavList from "../NavList/NavList";
import { WrapperElStyle } from "./MobileNavigation.styles";

const MobileNavigation = ({ isMenuActive }: { isMenuActive: boolean }) => {
  return (
    <WrapperElStyle className={isMenuActive ? "active" : ""}>
      <NavList />
    </WrapperElStyle>
  );
};

export default MobileNavigation;
