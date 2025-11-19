import { useState } from "react";
import { ItemElStyle, LabelStyle, ListElStyle } from "./NavList.styles";

const NavList = () => {
  const [isDropdownActive, setIsDropdownActive] = useState(false);
  return (
    <ListElStyle>
      <ItemElStyle>
        <LabelStyle
          href="#"
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className={isDropdownActive ? "active" : ""}
        >
          Pricing
        </LabelStyle>
      </ItemElStyle>

      <ItemElStyle>
        <LabelStyle
          href="#"
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className={isDropdownActive ? "active" : ""}
        >
          Product
        </LabelStyle>
      </ItemElStyle>

      <ItemElStyle>
        <LabelStyle
          href="#"
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className={isDropdownActive ? "active" : ""}
        >
          About Us
        </LabelStyle>
      </ItemElStyle>

      <ItemElStyle>
        <LabelStyle
          href="#"
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className={isDropdownActive ? "active" : ""}
        >
          Careers
        </LabelStyle>
      </ItemElStyle>

      <ItemElStyle>
        <LabelStyle
          href="#"
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className={isDropdownActive ? "active" : ""}
        >
          Community
        </LabelStyle>
      </ItemElStyle>
    </ListElStyle>
  );
};

export default NavList;
